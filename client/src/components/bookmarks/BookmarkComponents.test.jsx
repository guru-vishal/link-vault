import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import BookmarkCard from "./BookmarkCard";
import BookmarkForm from "./BookmarkForm";
import BookmarkFilters from "./BookmarkFilters";

const sampleBookmark = {
  _id: "bookmark-123",
  title: "React Documentation",
  url: "https://react.dev/learn",
  domain: "react.dev",
  description: "Learn React fundamentals.",
  isFavorite: false,
  isArchived: false,
  readingStatus: "Unread",
  collection: {
    _id: "collection-123",
    name: "Development",
  },
  tags: [
    {
      _id: "tag-123",
      name: "React",
      color: "#6366f1",
    },
  ],
};

describe("BookmarkCard", () => {
  const createProps = () => ({
    bookmark: sampleBookmark,
    onEdit: vi.fn(),
    onDelete: vi.fn(),
    onFavorite: vi.fn(),
    onArchive: vi.fn(),
    onStatusChange: vi.fn(),
  });

  it("should display bookmark details", () => {
    const props = createProps();

    render(<BookmarkCard {...props} />);

    expect(screen.getByText("React Documentation")).toBeInTheDocument();
    expect(screen.getByText("react.dev")).toBeInTheDocument();
    expect(screen.getByText("Learn React fundamentals.")).toBeInTheDocument();
    expect(screen.getByText("Development")).toBeInTheDocument();
    expect(screen.getByText("React", { selector: "span" })).toBeInTheDocument();
  });

  it("should display a fallback description when description is missing", () => {
    const props = createProps();

    props.bookmark = {
      ...sampleBookmark,
      description: "",
    };

    render(<BookmarkCard {...props} />);

    expect(screen.getByText("No description available.")).toBeInTheDocument();
  });

  it("should call onFavorite when the favorite button is clicked", async () => {
    const user = userEvent.setup();
    const props = createProps();

    render(<BookmarkCard {...props} />);

    await user.click(screen.getByRole("button", { name: "Toggle favorite" }));

    expect(props.onFavorite).toHaveBeenCalledWith("bookmark-123");
  });

  it("should call onEdit with the bookmark when edit is clicked", async () => {
    const user = userEvent.setup();
    const props = createProps();

    render(<BookmarkCard {...props} />);

    await user.click(screen.getByRole("button", { name: "Edit bookmark" }));

    expect(props.onEdit).toHaveBeenCalledWith(sampleBookmark);
  });

  it("should call onDelete with the bookmark ID", async () => {
    const user = userEvent.setup();
    const props = createProps();

    render(<BookmarkCard {...props} />);

    await user.click(screen.getByRole("button", { name: "Delete bookmark" }));

    expect(props.onDelete).toHaveBeenCalledWith("bookmark-123");
  });

  it("should call onArchive when archive is clicked", async () => {
    const user = userEvent.setup();
    const props = createProps();

    render(<BookmarkCard {...props} />);

    await user.click(screen.getByRole("button", { name: "Toggle archive" }));

    expect(props.onArchive).toHaveBeenCalledWith("bookmark-123");
  });

  it("should call onStatusChange when reading status changes", async () => {
    const user = userEvent.setup();
    const props = createProps();

    render(<BookmarkCard {...props} />);

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Reading status" }),
      "Completed",
    );

    expect(props.onStatusChange).toHaveBeenCalledWith(
      "bookmark-123",
      "Completed",
    );
  });

  it("should provide the correct external bookmark link", () => {
    const props = createProps();

    render(<BookmarkCard {...props} />);

    const link = screen.getByRole("link", { name: /visit/i });

    expect(link).toHaveAttribute("href", sampleBookmark.url);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});

describe("BookmarkForm", () => {
  const collections = [
    { _id: "collection-123", name: "Development" },
    { _id: "collection-456", name: "Research" },
  ];

  const tags = [
    { _id: "tag-123", name: "React" },
    { _id: "tag-456", name: "JavaScript" },
  ];

  const createProps = (overrides = {}) => ({
    bookmark: null,
    collections,
    tags,
    onSubmit: vi.fn().mockResolvedValue(undefined),
    onClose: vi.fn(),
    ...overrides,
  });

  it("should render the create bookmark form", () => {
    render(<BookmarkForm {...createProps()} />);

    expect(
      screen.getByRole("heading", { name: "Add Bookmark" }),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("https://example.com"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Add Bookmark" }),
    ).toBeInTheDocument();
  });

  it("should populate fields when editing an existing bookmark", () => {
    render(
      <BookmarkForm
        {...createProps({
          bookmark: {
            ...sampleBookmark,
            tags: ["tag-123"],
          },
        })}
      />,
    );

    expect(screen.getByPlaceholderText("https://example.com")).toHaveValue(
      sampleBookmark.url,
    );

    expect(
      screen.getByPlaceholderText("Give your bookmark a title"),
    ).toHaveValue(sampleBookmark.title);

    expect(
      screen.getByPlaceholderText("What is this resource about?"),
    ).toHaveValue(sampleBookmark.description);

    expect(screen.getByRole("combobox")).toHaveValue("collection-123");
    expect(screen.getByRole("button", { name: "React" })).toHaveClass(
      "bg-indigo-600",
    );
  });

  it("should call onSubmit with trimmed form values", async () => {
    const user = userEvent.setup();
    const props = createProps();

    render(<BookmarkForm {...props} />);

    await user.type(
      screen.getByPlaceholderText("https://example.com"),
      "https://example.com/article",
    );

    await user.type(
      screen.getByPlaceholderText("Give your bookmark a title"),
      "  Example Article  ",
    );

    await user.type(
      screen.getByPlaceholderText("What is this resource about?"),
      "  An example description  ",
    );

    await user.click(screen.getByRole("button", { name: "Add Bookmark" }));

    await waitFor(() => {
      expect(props.onSubmit).toHaveBeenCalledWith({
        title: "Example Article",
        url: "https://example.com/article",
        description: "An example description",
        collection: null,
        tags: [],
      });
    });

    expect(props.onClose).toHaveBeenCalled();
  });

  it("should submit the selected collection and tags", async () => {
    const user = userEvent.setup();
    const props = createProps();

    render(<BookmarkForm {...props} />);

    await user.type(
      screen.getByPlaceholderText("https://example.com"),
      "https://example.com",
    );

    await user.selectOptions(screen.getByRole("combobox"), "collection-456");

    await user.click(screen.getByRole("button", { name: "React" }));
    await user.click(screen.getByRole("button", { name: "JavaScript" }));

    await user.click(screen.getByRole("button", { name: "Add Bookmark" }));

    await waitFor(() => {
      expect(props.onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          collection: "collection-456",
          tags: ["tag-123", "tag-456"],
        }),
      );
    });
  });

  it("should allow a selected tag to be deselected", async () => {
    const user = userEvent.setup();
    const props = createProps();

    render(<BookmarkForm {...props} />);

    await user.type(
      screen.getByPlaceholderText("https://example.com"),
      "https://example.com",
    );

    await user.click(screen.getByRole("button", { name: "React" }));
    await user.click(screen.getByRole("button", { name: "React" }));

    await user.click(screen.getByRole("button", { name: "Add Bookmark" }));

    await waitFor(() => {
      expect(props.onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ tags: [] }),
      );
    });
  });

  it("should display an error when onSubmit fails", async () => {
    const user = userEvent.setup();
    const props = createProps({
      onSubmit: vi.fn().mockRejectedValue({
        response: {
          data: {
            message: "Bookmark URL already exists.",
          },
        },
      }),
    });

    render(<BookmarkForm {...props} />);

    await user.type(
      screen.getByPlaceholderText("https://example.com"),
      "https://example.com",
    );

    await user.click(screen.getByRole("button", { name: "Add Bookmark" }));

    expect(
      await screen.findByText("Bookmark URL already exists."),
    ).toBeInTheDocument();

    expect(props.onClose).not.toHaveBeenCalled();
  });

  it("should display a fallback error when onSubmit fails without an API message", async () => {
    const user = userEvent.setup();
    const props = createProps({
      onSubmit: vi.fn().mockRejectedValue(new Error("Network error")),
    });

    render(<BookmarkForm {...props} />);

    await user.type(
      screen.getByPlaceholderText("https://example.com"),
      "https://example.com",
    );

    await user.click(screen.getByRole("button", { name: "Add Bookmark" }));

    expect(
      await screen.findByText("Unable to save bookmark. Please try again."),
    ).toBeInTheDocument();
  });

  it("should close the form when Cancel is clicked", async () => {
    const user = userEvent.setup();
    const props = createProps();

    render(<BookmarkForm {...props} />);

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(props.onClose).toHaveBeenCalled();
  });

  it("should show an empty-state message when no tags are available", () => {
    render(<BookmarkForm {...createProps({ tags: [] })} />);

    expect(
      screen.getByText("No tags available. Create tags from the Tags section."),
    ).toBeInTheDocument();
  });
});

describe("BookmarkFilters", () => {
  const filters = {
    search: "",
    collection: "",
    tag: "",
    readingStatus: "",
    isFavorite: "",
    isArchived: false,
    sortBy: "createdAt",
    order: "desc",
  };

  const collections = [{ _id: "collection-123", name: "Development" }];

  const tags = [{ _id: "tag-123", name: "React" }];

  const renderFilters = (overrides = {}) => {
    const setFilters = vi.fn();

    render(
      <BookmarkFilters
        filters={{ ...filters, ...overrides.filters }}
        setFilters={setFilters}
        collections={collections}
        tags={tags}
      />,
    );

    return setFilters;
  };

  it("should render the search field and filter controls", () => {
    renderFilters();

    expect(
      screen.getByPlaceholderText("Search bookmarks..."),
    ).toBeInTheDocument();

    expect(screen.getByText("All collections")).toBeInTheDocument();
    expect(screen.getByText("All tags")).toBeInTheDocument();
    expect(screen.getByText("All reading statuses")).toBeInTheDocument();
    expect(screen.getByText("Show archived bookmarks")).toBeInTheDocument();
  });

  it("should update the search filter", async () => {
    const user = userEvent.setup();
    const setFilters = renderFilters();

    await user.type(
      screen.getByPlaceholderText("Search bookmarks..."),
      "React",
    );

    expect(setFilters).toHaveBeenCalledTimes(5);

    const lastUpdater = setFilters.mock.calls.at(-1)[0];

    expect(lastUpdater(filters)).toEqual({
      ...filters,
      search: "t",
    });
  });

  it("should update the collection filter", async () => {
    const user = userEvent.setup();
    const setFilters = renderFilters();

    await user.selectOptions(
      screen.getByDisplayValue("All collections"),
      "collection-123",
    );

    const updater = setFilters.mock.calls.at(-1)[0];

    expect(updater(filters)).toEqual({
      ...filters,
      collection: "collection-123",
    });
  });

  it("should update the tag filter", async () => {
    const user = userEvent.setup();
    const setFilters = renderFilters();

    await user.selectOptions(screen.getByDisplayValue("All tags"), "tag-123");

    const updater = setFilters.mock.calls.at(-1)[0];

    expect(updater(filters)).toEqual({
      ...filters,
      tag: "tag-123",
    });
  });

  it("should update the archived checkbox", async () => {
    const user = userEvent.setup();
    const setFilters = renderFilters();

    await user.click(
      screen.getByRole("checkbox", { name: "Show archived bookmarks" }),
    );

    const updater = setFilters.mock.calls.at(-1)[0];

    expect(updater(filters)).toEqual({
      ...filters,
      isArchived: true,
    });
  });

  it("should update sorting options", async () => {
    const user = userEvent.setup();
    const setFilters = renderFilters();

    await user.selectOptions(
      screen.getByDisplayValue("Newest first"),
      "title:asc",
    );

    const updater = setFilters.mock.calls.at(-1)[0];

    expect(updater(filters)).toEqual({
      ...filters,
      sortBy: "title",
      order: "asc",
    });
  });

  it("should reset all filters when Clear is clicked", async () => {
    const user = userEvent.setup();
    const setFilters = renderFilters({
      filters: {
        search: "React",
        collection: "collection-123",
        tag: "tag-123",
        readingStatus: "Reading",
        isFavorite: "true",
        isArchived: true,
        sortBy: "title",
        order: "asc",
      },
    });

    await user.click(screen.getByRole("button", { name: /clear/i }));

    expect(setFilters).toHaveBeenCalledWith({
      search: "",
      collection: "",
      tag: "",
      readingStatus: "",
      isFavorite: "",
      isArchived: false,
      sortBy: "createdAt",
      order: "desc",
    });
  });
});
