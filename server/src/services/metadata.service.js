
import axios from "axios";
import * as cheerio from "cheerio";
import dns from "node:dns/promises";
import net from "node:net";
import http from "node:http";
import https from "node:https";
import ipaddr from "ipaddr.js";

const USER_AGENT =
  "LinkVaultBot/1.0 (+https://linkvault.app)";

const isPublicIp = (address) => {
  try {
    const parsed = ipaddr.process(address);
    return parsed.range() === "unicast";
  } catch {
    return false;
  }
};

const resolveSafeHost = async (hostname) => {
  const directFamily = net.isIP(hostname);

  if (directFamily) {
    if (!isPublicIp(hostname)) {
      throw new Error("Private or reserved IP addresses are not allowed");
    }

    return [{ address: hostname, family: directFamily }];
  }

  const records = await dns.lookup(hostname, {
    all: true,
    verbatim: true,
  });

  if (
    !records.length ||
    records.some((record) => !isPublicIp(record.address))
  ) {
    throw new Error("Hostname resolves to an unsafe IP address");
  }

  return records;
};

const validateUrl = (value) => {
  let url;

  try {
    url = new URL(value);
  } catch {
    throw new Error("Invalid bookmark URL");
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Only HTTP and HTTPS URLs are supported");
  }

  if (url.username || url.password) {
    throw new Error("URLs containing credentials are not allowed");
  }

  if (url.port && !["80", "443"].includes(url.port)) {
    throw new Error("This destination port is not allowed");
  }

  return url;
};

// Strict URL validation, separate from optional metadata extraction.
export const validatePublicUrl = async (rawUrl) => {
  const url = validateUrl(rawUrl);

  const hostname = url.hostname
    .replace(/^\[|\]$/g, "")
    .toLowerCase()
    .replace(/\.$/, "");

  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    (!net.isIP(hostname) && !hostname.includes("."))
  ) {
    const error = new Error(
      "Local or internal destinations are not allowed"
    );
    error.statusCode = 400;
    throw error;
  }

  try {
    await resolveSafeHost(hostname);
  } catch {
    const error = new Error(
      "Bookmark URL must resolve exclusively to public IP addresses"
    );
    error.statusCode = 400;
    throw error;
  }

  return url;
};

const getMetaContent = ($, selectors) => {
  for (const selector of selectors) {
    const content = $(selector).attr("content")?.trim();

    if (content) return content;
  }

  return "";
};

export const extractMetadata = async (rawUrl) => {
  try {
    const url = await validatePublicUrl(rawUrl);

    const hostname = url.hostname.replace(/^\[|\]$/g, "");
    const records = await resolveSafeHost(hostname);

    // Pin the HTTP connection to a previously validated IP.
    const selected = records[0];

    const safeLookup = (_hostname, options, callback) => {
      if (typeof options === "function") {
        callback = options;
        options = {};
      }

      if (options?.all) {
        callback(null, records);
      } else {
        callback(null, selected.address, selected.family);
      }
    };

    const agentOptions = {
      lookup: safeLookup,
    };

    const response = await axios.get(url.href, {
      timeout: 8000,
      maxRedirects: 0,
      maxContentLength: 2 * 1024 * 1024,
      maxBodyLength: 2 * 1024 * 1024,
      responseType: "text",
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml",
      },
      httpAgent: new http.Agent(agentOptions),
      httpsAgent: new https.Agent(agentOptions),
      validateStatus: (status) => status >= 200 && status < 300,
    });

    const contentType = response.headers["content-type"] || "";

    if (!contentType.toLowerCase().includes("text/html")) {
      throw new Error("The URL did not return an HTML document");
    }

    const $ = cheerio.load(response.data);

    const title =
      getMetaContent($, [
        'meta[property="og:title"]',
        'meta[name="twitter:title"]',
      ]) ||
      $("title").first().text().trim() ||
      url.hostname;

    const description = getMetaContent($, [
      'meta[property="og:description"]',
      'meta[name="description"]',
      'meta[name="twitter:description"]',
    ]);

    const faviconHref =
      $('link[rel~="icon"]').first().attr("href") ||
      $('link[rel="shortcut icon"]').first().attr("href") ||
      "/favicon.ico";

    const faviconCandidate = new URL(faviconHref, url.origin);

    const faviconUrl =
      faviconCandidate.origin === url.origin &&
      ["http:", "https:"].includes(faviconCandidate.protocol)
        ? faviconCandidate.href
        : new URL("/favicon.ico", url.origin).href;

    return {
      title: title.slice(0, 200),
      description: description.slice(0, 1000),
      domain: url.hostname,
      faviconUrl,
    };
  } catch (error) {
    // Metadata is optional. A failed fetch should not prevent saving a URL.
    return null;
  }
};
