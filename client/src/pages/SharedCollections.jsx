import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  Copy,
  Folder,
  Globe,
  RefreshCw,
  Search,
  Vault,
} from "lucide-react";

import { getPublicCollections } from "../services/collectionService";
import { useToast } from "../context/ToastContext";

const SharedCollections = ({ embedded = false }) => {
  const [collections, setCollections] = useState([]);
  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const toast = useToast();

  const detailBasePath = embedded ? "/shared-collections" : "/shared";

  const loadCollections = useCallback(
    async (page = 1, searchValue = search) => {
      try {
        setLoading(true);
        setError("");

        const params = {
          page,
          limit: 12,
        };

        if (searchValue.trim()) {
          params.search = searchValue.trim();
        }

        const result = await getPublicCollections(params);

        setCollections(result.collections || []);
        setPagination(
          result.pagination || {
            page,
            totalPages: 1,
            total: result.collections?.length || 0,
          }
        );
      } catch (err) {
        const message =
          err.response?.data?.message ||
          "Unable to load shared collections.";
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    },
    [search, toast]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      loadCollections(1, search);
    }, 250);

    return () => clearTimeout(timer);
  }, [search, loadCollections]);

  const handleCopyLink = async (shareId) => {
    const shareUrl = `${window.location.origin}/shared/${encodeURIComponent(
      shareId
    )}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Public collection link copied!");
    } catch {
      const message =
        "Unable to copy the link. Please check browser permissions.";
      setError(message);
      toast.error(message);
    }
  };

  const content = (
    <div className="mx-auto max-w-7xl">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100">
            <Globe size={13} />
            Public Directory
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Shared Collections
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            Explore curated public collections shared by the LinkVault community.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => loadCollections(pagination.page, search)}
            className="group rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50/40 hover:text-indigo-700"
            title="Refresh shared collections"
            aria-label="Refresh shared collections"
          >
            <RefreshCw
              size={18}
              className="transition-transform duration-500 group-hover:rotate-180"
            />
          </button>

          {!embedded && (
            <Link
              to="/login"
              className="lv-btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30"
            >
              Open Vault
              <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search shared collections..."
          className="w-full rounded-xl border border-slate-200 bg-white/95 py-2.5 pl-10 pr-4 text-sm shadow-xs outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
        />
      </div>

      {error && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span>{error}</span>
          <button
            onClick={() => setError("")}
            className="font-medium hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {loading ? (
        <div className="flex min-h-64 items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
        </div>
      ) : collections.length === 0 ? (
        <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/90 p-8 text-center shadow-xs backdrop-blur-xs">
          <Globe size={45} className="lv-icon-float mb-4 text-indigo-300" />

          <h2 className="text-lg font-semibold text-slate-700">
            {search ? "No matching shared collections" : "No shared collections yet"}
          </h2>

          <p className="mt-2 max-w-sm text-sm text-slate-500">
            {search
              ? "Try a different search term to find public collections."
              : "Set any of your collections to public and it will appear here automatically."}
          </p>
        </div>
      ) : (
        <>
          <div className="mb-5 flex items-center justify-between text-sm text-slate-500">
            <span>{pagination.total} shared collection(s)</span>
            {pagination.totalPages > 1 && (
              <span className="text-xs text-slate-400">
                Page {pagination.page} of {pagination.totalPages}
              </span>
            )}
          </div>

          <div className="lv-stagger grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {collections.map((collection) => (
              <article
                key={collection._id}
                className="lv-card-lift lv-fade-up group flex flex-col rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-sm backdrop-blur-xs"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 text-indigo-600 ring-1 ring-indigo-100/80 transition duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <Folder size={22} />
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100">
                    <Globe size={12} />
                    Public
                  </span>
                </div>

                <h2 className="text-lg font-semibold text-slate-900">
                  {collection.name}
                </h2>

                <p className="mt-2 line-clamp-3 min-h-10 flex-1 text-sm text-slate-500">
                  {collection.description ||
                    "Explore this collection of resources."}
                </p>

                <div className="mt-4 flex items-center gap-1.5 text-sm text-slate-500">
                  <Bookmark size={15} className="text-indigo-500" />
                  <span>{collection.bookmarkCount ?? 0} bookmark(s)</span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    to={`${detailBasePath}/${encodeURIComponent(collection.shareId)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:text-fuchsia-600"
                  >
                    Open collection
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleCopyLink(collection.shareId)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    <Copy size={14} />
                    Copy link
                  </button>
                </div>
              </article>
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                disabled={pagination.page <= 1}
                onClick={() => loadCollections(pagination.page - 1, search)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm text-slate-600">
                {pagination.page} / {pagination.totalPages}
              </span>

              <button
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => loadCollections(pagination.page + 1, search)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );

  if (embedded) {
    return <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-10">{content}</div>;
  }

  return (
    <div className="lv-auth-bg min-h-screen">
      <div
        className="lv-blob -left-24 -top-24 h-96 w-96 bg-indigo-400/35"
        aria-hidden="true"
      />
      <div
        className="lv-blob lv-blob-slow -bottom-24 -right-24 h-96 w-96 bg-sky-300/40"
        style={{ animationDelay: "-7s" }}
        aria-hidden="true"
      />

      <header className="sticky top-0 z-20 border-b border-white/70 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
          <Link to="/shared" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 text-white shadow-md shadow-indigo-500/30">
              <Vault size={19} strokeWidth={2.2} />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              LinkVault
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="rounded-xl bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 px-4 py-10 sm:px-6 lg:px-10">
        {content}
      </main>
    </div>
  );
};

export default SharedCollections;
