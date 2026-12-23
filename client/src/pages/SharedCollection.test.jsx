import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import SharedCollection from "./SharedCollection";
import api from "../services/api";

vi.mock("../services/api", () => ({
  default: {
    get: vi.fn(),
  },
}));

const mockCollection = {
  _id: "collection-1",
  name: "Web Development Resources",
  description: "Useful resources for learning web development.",
  shareId: "a".repeat(64),
  bookmarks: [
    {
      _id: "bookmark-1",
      title: "React Documentation",
      url: "https://react.dev",
      description: "Official React documentation.",
      domain: "react.dev",
      faviconUrl: "https://react.dev/favicon.ico",
    },
    {
      _id: "bookmark-2",
      title: "MDN Web Docs",
      url: "https://developer.mozilla.org",
      description: "Web development documentation.",
      domain: "developer.mozilla.org",
      faviconUrl: "https://developer.mozilla.org/favicon.ico",
    },
  ],
};

const renderSharedCollection = (shareId = "a".repeat(64)) => {
  return render(
    <MemoryRouter initialEntries={[`/shared/${shareId}`]}>
      <Routes>
        <Route path="/shared/:shareId" element={<SharedCollection />} />
      </Routes>
    </MemoryRouter>,
  );
};

describe("SharedCollection page", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    api.get.mockResolvedValue({
      data: {
        data: {
          collection: mockCollection,
        },
      },
    });
  });

  it("should display the loading state initially", () => {
    api.get.mockReturnValue(new Promise(() => {}));

    renderSharedCollection();

    expect(document.querySelector(".animate-spin")).toBeInTheDocument();
  });

  it("should request the collection using the share ID", async () => {
    const shareId = "b".repeat(64);

    renderSharedCollection(shareId);

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledWith(`/public/collections/${shareId}`);
    });
  });

  it("should display the public collection name", async () => {
    renderSharedCollection();

    expect(
      await screen.findByRole("heading", {
        name: "Web Development Resources",
      }),
    ).toBeInTheDocument();
  });

  it("should display the collection description", async () => {
    renderSharedCollection();

    expect(
      await screen.findByText("Useful resources for learning web development."),
    ).toBeInTheDocument();
  });

  it("should display all bookmarks in the collection", async () => {
    renderSharedCollection();

    expect(await screen.findByText("React Documentation")).toBeInTheDocument();

    expect(screen.getByText("MDN Web Docs")).toBeInTheDocument();
  });

  it("should display bookmark descriptions", async () => {
    renderSharedCollection();

    expect(
      await screen.findByText("Official React documentation."),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Web development documentation."),
    ).toBeInTheDocument();
  });

  it("should display an empty state when the collection has no bookmarks", async () => {
    api.get.mockResolvedValueOnce({
      data: {
        data: {
          collection: {
            ...mockCollection,
            bookmarks: [],
          },
        },
      },
    });

    renderSharedCollection();

    expect(
      await screen.findByText("This collection has no bookmarks yet."),
    ).toBeInTheDocument();
  });

  it("should display fallback collection description when description is empty", async () => {
    api.get.mockResolvedValueOnce({
      data: {
        data: {
          collection: {
            ...mockCollection,
            description: "",
          },
        },
      },
    });

    renderSharedCollection();

    expect(
      await screen.findByText("Explore this collection of resources."),
    ).toBeInTheDocument();
  });

  it("should display fallback bookmark description when description is missing", async () => {
    api.get.mockResolvedValueOnce({
      data: {
        data: {
          collection: {
            ...mockCollection,
            bookmarks: [
              {
                _id: "bookmark-3",
                title: "JavaScript Guide",
                url: "https://javascript.info",
              },
            ],
          },
        },
      },
    });

    renderSharedCollection();

    expect(await screen.findByText("JavaScript Guide")).toBeInTheDocument();

    expect(screen.getByText("No description available.")).toBeInTheDocument();
  });

  it("should display an unavailable message when the API request fails", async () => {
    api.get.mockRejectedValueOnce({
      response: {
        data: {
          message: "This collection is private.",
        },
      },
    });

    renderSharedCollection();

    expect(
      await screen.findByRole("heading", {
        name: "Collection unavailable",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("This collection is private.")).toBeInTheDocument();
  });

  it("should display a fallback error when the API provides no message", async () => {
    api.get.mockRejectedValueOnce(new Error("Network error"));

    renderSharedCollection();

    expect(
      await screen.findByText("This collection is unavailable or private."),
    ).toBeInTheDocument();
  });

  it("should display a fallback message when the API returns no collection", async () => {
    api.get.mockResolvedValueOnce({
      data: {
        data: {
          collection: null,
        },
      },
    });

    renderSharedCollection();

    expect(
      await screen.findByRole("heading", {
        name: "Collection unavailable",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("This collection does not exist."),
    ).toBeInTheDocument();
  });

  it("should provide working external bookmark links", async () => {
    renderSharedCollection();

    const links = await screen.findAllByRole("link", {
      name: "Visit resource",
    });

    const reactLink = links.find(
      (link) => link.getAttribute("href") === "https://react.dev",
    );

    expect(reactLink).toBeDefined();
    expect(reactLink).toHaveAttribute("target", "_blank");
    expect(reactLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("should render one visit link for each bookmark", async () => {
    renderSharedCollection();

    const links = await screen.findAllByRole("link", {
      name: "Visit resource",
    });

    expect(links).toHaveLength(2);
  });
});
