import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import Bookmarks from "./Bookmarks";

const mocks = vi.hoisted(() => ({
  apiGet: vi.fn(),
  getBookmarks: vi.fn(),
  createBookmark: vi.fn(),
  updateBookmark: vi.fn(),
  deleteBookmark: vi.fn(),
  toggleFavorite: vi.fn(),
  toggleArchive: vi.fn(),
  changeReadingStatus: vi.fn(),
}));

vi.mock("../services/api", () => ({
  default: {
    get: mocks.apiGet,
  },
}));

vi.mock("../services/bookmarkService", () => ({
  getBookmarks: mocks.getBookmarks,
  createBookmark: mocks.createBookmark,
  updateBookmark: mocks.updateBookmark,
  deleteBookmark: mocks.deleteBookmark,
  toggleFavorite: mocks.toggleFavorite,
  toggleArchive: mocks.toggleArchive,
  changeReadingStatus: mocks.changeReadingStatus,
}));

vi.mock("../components/bookmarks/BookmarkCard", () => ({
  default: ({
    bookmark,
    onEdit,
    onDelete,
    onFavorite,
    onArchive,
    onStatusChange,
  }) => (
    <div data-testid={`bookmark-${bookmark._id}`}>
      <span>{bookmark.title}</span>
      <button onClick={() => onEdit(bookmark)}>Edit {bookmark.title}</button>
      <button onClick={() => onDelete(bookmark._id)}>
        Delete {bookmark.title}
      </button>
      <button onClick={() => onFavorite(bookmark._id)}>
        Favorite {bookmark.title}
      </button>
      <button onClick={() => onArchive(bookmark._id)}>
        Archive {bookmark.title}
      </button>
      <button onClick={() => onStatusChange(bookmark._id, "Completed")}>
        Complete {bookmark.title}
      </button>
    </div>
  ),
}));

vi.mock("../components/bookmarks/BookmarkForm", () => ({
  default: ({ bookmark, onSubmit, onClose }) => (
    <div data-testid="bookmark-form">
      <p>{bookmark ? `Editing: ${bookmark.title}` : "Creating bookmark"}</p>
      <button
        onClick={async () => {
          await onSubmit({
            title: "New Resource",
            url: "https://example.com",
            description: "Test resource",
            collection: null,
            tags: [],
          });

          onClose();
        }}
      >
        Save test bookmark
      </button>
      <button onClick={onClose}>Close test form</button>
    </div>
  ),
}));

const sampleBookmark = {
  _id: "bookmark-123",
  title: "React Documentation",
  url: "https://react.dev",
  description: "Learn React",
  readingStatus: "Unread",
  isFavorite: false,
  isArchived: false,
};

const samplePagination = {
  page: 1,
  totalPages: 1,
  total: 1,
};

const setup = (initialEntry = "/bookmarks") => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Bookmarks />
    </MemoryRouter>,
  );
};

describe("Bookmarks page", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.apiGet.mockImplementation((url) => {
      if (url === "/collections") {
        return Promise.resolve({
          data: {
            data: {
              collections: [{ _id: "collection-123", name: "Development" }],
            },
          },
        });
      }

      if (url === "/tags") {
        return Promise.resolve({
          data: {
            data: {
              tags: [{ _id: "tag-123", name: "React" }],
            },
          },
        });
      }

      return Promise.resolve({ data: { data: {} } });
    });

    mocks.getBookmarks.mockResolvedValue({
      bookmarks: [sampleBookmark],
      pagination: samplePagination,
    });

    mocks.createBookmark.mockResolvedValue({});
    mocks.updateBookmark.mockResolvedValue({});
    mocks.deleteBookmark.mockResolvedValue({});
    mocks.toggleFavorite.mockResolvedValue({});
    mocks.toggleArchive.mockResolvedValue({});
    mocks.changeReadingStatus.mockResolvedValue({});

    vi.spyOn(window, "confirm").mockReturnValue(true);
  });

  it("should display the page heading", async () => {
    setup();

    expect(
      screen.getByRole("heading", { name: "My Bookmarks" }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Save and organize your favorite resources."),
    ).toBeInTheDocument();

    // Wait for asynchronous data loading triggered by useEffect.
    expect(await screen.findByText("React Documentation")).toBeInTheDocument();

    await waitFor(() => {
      expect(mocks.apiGet).toHaveBeenCalledWith("/collections");
      expect(mocks.apiGet).toHaveBeenCalledWith("/tags");
      expect(mocks.getBookmarks).toHaveBeenCalled();
    });
  });

  it("should load bookmarks, collections, and tags", async () => {
    setup();

    expect(await screen.findByText("React Documentation")).toBeInTheDocument();

    await waitFor(() => {
      expect(mocks.apiGet).toHaveBeenCalledWith("/collections");
      expect(mocks.apiGet).toHaveBeenCalledWith("/tags");
      expect(mocks.getBookmarks).toHaveBeenCalledWith(
        expect.objectContaining({
          page: 1,
          limit: 12,
          sortBy: "createdAt",
          order: "desc",
          isArchived: "false",
        }),
      );
    });

    expect(screen.getByText("1 bookmark(s) found")).toBeInTheDocument();
    expect(screen.getByText("Page 1 of 1")).toBeInTheDocument();
  });

  it("should display an empty state when no bookmarks exist", async () => {
    mocks.getBookmarks.mockResolvedValue({
      bookmarks: [],
      pagination: { page: 1, totalPages: 1, total: 0 },
    });

    setup();

    expect(await screen.findByText("No bookmarks found")).toBeInTheDocument();
    expect(screen.getByText(/Try changing your filters/)).toBeInTheDocument();
  });

  it("should display an error when bookmark loading fails", async () => {
    mocks.getBookmarks.mockRejectedValue({
      response: {
        data: { message: "Unable to fetch resources." },
      },
    });

    setup();

    expect(
      await screen.findByText("Unable to fetch resources."),
    ).toBeInTheDocument();
  });

  it("should open the create form", async () => {
    const user = userEvent.setup();

    setup();

    await user.click(
      await screen.findByRole("button", { name: "Add Bookmark" }),
    );

    expect(screen.getByTestId("bookmark-form")).toBeInTheDocument();
    expect(screen.getByText("Creating bookmark")).toBeInTheDocument();
  });

  it("should create a bookmark and reload the list", async () => {
    const user = userEvent.setup();

    setup();

    await user.click(
      await screen.findByRole("button", { name: "Add Bookmark" }),
    );
    await user.click(
      screen.getByRole("button", { name: "Save test bookmark" }),
    );

    await waitFor(() => {
      expect(mocks.createBookmark).toHaveBeenCalledWith({
        title: "New Resource",
        url: "https://example.com",
        description: "Test resource",
        collection: null,
        tags: [],
      });
    });

    await waitFor(() => {
      expect(mocks.getBookmarks).toHaveBeenCalledTimes(2);
    });

    await waitFor(() => {
      expect(screen.queryByTestId("bookmark-form")).not.toBeInTheDocument();
    });
  });

  it("should open the edit form with the selected bookmark", async () => {
    const user = userEvent.setup();

    setup();

    await user.click(
      await screen.findByRole("button", { name: "Edit React Documentation" }),
    );

    expect(
      screen.getByText("Editing: React Documentation"),
    ).toBeInTheDocument();
  });

  it("should update an existing bookmark and reload the list", async () => {
    const user = userEvent.setup();

    setup();

    await user.click(
      await screen.findByRole("button", { name: "Edit React Documentation" }),
    );
    await user.click(
      screen.getByRole("button", { name: "Save test bookmark" }),
    );

    await waitFor(() => {
      expect(mocks.updateBookmark).toHaveBeenCalledWith(
        "bookmark-123",
        expect.objectContaining({
          title: "New Resource",
          url: "https://example.com",
        }),
      );
    });

    await waitFor(() => {
      expect(mocks.getBookmarks).toHaveBeenCalledTimes(2);
    });
  });

  it("should delete a bookmark after confirmation", async () => {
    const user = userEvent.setup();

    setup();

    await user.click(
      await screen.findByRole("button", { name: "Delete React Documentation" }),
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Are you sure you want to permanently delete this bookmark?",
      ),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Delete" }));

    await waitFor(() => {
      expect(mocks.deleteBookmark).toHaveBeenCalledWith("bookmark-123");
    });
  });

  it("should not delete a bookmark when confirmation is cancelled", async () => {
    const user = userEvent.setup();

    setup();

    await user.click(
      await screen.findByRole("button", { name: "Delete React Documentation" }),
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(mocks.deleteBookmark).not.toHaveBeenCalled();
  });

  it("should toggle favorite status and reload bookmarks", async () => {
    const user = userEvent.setup();

    setup();

    await user.click(
      await screen.findByRole("button", {
        name: "Favorite React Documentation",
      }),
    );

    await waitFor(() => {
      expect(mocks.toggleFavorite).toHaveBeenCalledWith("bookmark-123");
      expect(mocks.getBookmarks).toHaveBeenCalledTimes(2);
    });
  });

  it("should toggle archive status and reload bookmarks", async () => {
    const user = userEvent.setup();

    setup();

    await user.click(
      await screen.findByRole("button", {
        name: "Archive React Documentation",
      }),
    );

    await waitFor(() => {
      expect(mocks.toggleArchive).toHaveBeenCalledWith("bookmark-123");
      expect(mocks.getBookmarks).toHaveBeenCalledTimes(2);
    });
  });

  it("should update reading status and reload bookmarks", async () => {
    const user = userEvent.setup();

    setup();

    await user.click(
      await screen.findByRole("button", {
        name: "Complete React Documentation",
      }),
    );

    await waitFor(() => {
      expect(mocks.changeReadingStatus).toHaveBeenCalledWith(
        "bookmark-123",
        "Completed",
      );
      expect(mocks.getBookmarks).toHaveBeenCalledTimes(2);
    });
  });

  it("should initialize the tag filter from the URL query parameter", async () => {
    setup("/bookmarks?tag=tag-123");

    await waitFor(() => {
      expect(mocks.getBookmarks).toHaveBeenCalledWith(
        expect.objectContaining({
          tag: "tag-123",
        }),
      );
    });
  });

  it("should display pagination controls when multiple pages exist", async () => {
    mocks.getBookmarks.mockResolvedValue({
      bookmarks: [sampleBookmark],
      pagination: {
        page: 1,
        totalPages: 3,
        total: 25,
      },
    });

    setup();

    expect(await screen.findByText("1 / 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next" })).toBeEnabled();
  });

  it("should load the next page when Next is clicked", async () => {
    const user = userEvent.setup();

    mocks.getBookmarks.mockResolvedValue({
      bookmarks: [sampleBookmark],
      pagination: {
        page: 1,
        totalPages: 3,
        total: 25,
      },
    });

    setup();

    await user.click(await screen.findByRole("button", { name: "Next" }));

    await waitFor(() => {
      expect(mocks.getBookmarks).toHaveBeenCalledWith(
        expect.objectContaining({ page: 2 }),
      );
    });
  });
});
