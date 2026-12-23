import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import CollectionCard from "./CollectionCard";
import CollectionForm from "./CollectionForm";

const sampleCollection = {
  _id: "collection-123",
  name: "Development Resources",
  description: "Useful programming resources",
  visibility: "private",
  bookmarkCount: 12,
  shareId: null,
};

describe("CollectionCard", () => {
  const onEdit = vi.fn();
  const onDelete = vi.fn();
  const onVisibilityChange = vi.fn();
  const onCopyLink = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderCard = (overrides = {}) =>
    render(
      <MemoryRouter>
        <CollectionCard
          collection={{ ...sampleCollection, ...overrides }}
          onEdit={onEdit}
          onDelete={onDelete}
          onVisibilityChange={onVisibilityChange}
          onCopyLink={onCopyLink}
        />
      </MemoryRouter>,
    );

  it("should display collection details", () => {
    renderCard();

    expect(screen.getByText("Development Resources")).toBeInTheDocument();

    expect(
      screen.getByText("Useful programming resources"),
    ).toBeInTheDocument();

    expect(screen.getByText("12 bookmark(s)")).toBeInTheDocument();
  });

  it("should display a fallback description when description is empty", () => {
    renderCard({ description: "" });

    expect(screen.getByText("No description provided.")).toBeInTheDocument();
  });

  it("should display private visibility by default", () => {
    renderCard();

    expect(screen.getAllByText("Private")).toHaveLength(2);

    expect(
      screen.getByText("Only you can access this collection."),
    ).toBeInTheDocument();
  });

  it("should display public visibility and copy link option", () => {
    renderCard({
      visibility: "public",
      shareId: "a".repeat(64),
    });

    expect(screen.getAllByText("Public")).toHaveLength(2);

    expect(
      screen.getByRole("button", { name: /copy link/i }),
    ).toBeInTheDocument();
  });

  it("should support the bookmarksCount fallback", () => {
    renderCard({
      bookmarkCount: undefined,
      bookmarksCount: 5,
    });

    expect(screen.getByText("5 bookmark(s)")).toBeInTheDocument();
  });

  it("should use zero when bookmark count is unavailable", () => {
    renderCard({
      bookmarkCount: undefined,
      bookmarksCount: undefined,
    });

    expect(screen.getByText("0 bookmark(s)")).toBeInTheDocument();
  });

  it("should call onVisibilityChange when visibility changes", async () => {
    const user = userEvent.setup();

    renderCard();

    await user.selectOptions(screen.getByRole("combobox"), "public");

    expect(onVisibilityChange).toHaveBeenCalledWith("collection-123", "public");
  });

  it("should call onCopyLink with the share ID", async () => {
    const user = userEvent.setup();
    const shareId = "a".repeat(64);

    renderCard({
      visibility: "public",
      shareId,
    });

    await user.click(screen.getByRole("button", { name: /copy link/i }));

    expect(onCopyLink).toHaveBeenCalledWith(shareId);
  });

  it("should call onEdit with the collection", async () => {
    const user = userEvent.setup();

    renderCard();

    await user.click(screen.getByRole("button", { name: "Edit collection" }));

    expect(onEdit).toHaveBeenCalledWith(sampleCollection);
  });

  it("should call onDelete with the collection ID", async () => {
    const user = userEvent.setup();

    renderCard();

    await user.click(screen.getByRole("button", { name: "Delete collection" }));

    expect(onDelete).toHaveBeenCalledWith("collection-123");
  });
});

describe("CollectionForm", () => {
  const onSubmit = vi.fn();
  const onClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    onSubmit.mockResolvedValue(undefined);
  });

  const renderForm = (collection = null) =>
    render(
      <CollectionForm
        collection={collection}
        onSubmit={onSubmit}
        onClose={onClose}
      />,
    );

  it("should render the create collection form", () => {
    renderForm();

    expect(
      screen.getByRole("heading", { name: "Create Collection" }),
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("e.g. Programming Resources"),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Create Collection" }),
    ).toBeInTheDocument();
  });

  it("should render the edit form with existing collection details", () => {
    renderForm(sampleCollection);

    expect(
      screen.getByRole("heading", { name: "Edit Collection" }),
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("e.g. Programming Resources"),
    ).toHaveValue("Development Resources");

    expect(
      screen.getByPlaceholderText("Describe what this collection contains..."),
    ).toHaveValue("Useful programming resources");
  });

  it("should submit trimmed collection details", async () => {
    const user = userEvent.setup();

    renderForm();

    await user.type(
      screen.getByPlaceholderText("e.g. Programming Resources"),
      "  Java Resources  ",
    );

    await user.type(
      screen.getByPlaceholderText("Describe what this collection contains..."),
      "  Java tutorials and documentation  ",
    );

    await user.click(screen.getByRole("button", { name: "Create Collection" }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        name: "Java Resources",
        description: "Java tutorials and documentation",
      });
    });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("should display validation error for a whitespace-only name", async () => {
    const user = userEvent.setup();

    renderForm();

    await user.type(
      screen.getByPlaceholderText("e.g. Programming Resources"),
      "   ",
    );

    await user.click(screen.getByRole("button", { name: "Create Collection" }));

    expect(
      await screen.findByText("Collection name is required."),
    ).toBeInTheDocument();

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("should not submit when the collection name is empty", async () => {
    const user = userEvent.setup();

    renderForm();

    await user.click(screen.getByRole("button", { name: "Create Collection" }));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("should call onClose when Cancel is clicked", async () => {
    const user = userEvent.setup();

    renderForm();

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("should call onClose when the close icon is clicked", async () => {
    const user = userEvent.setup();

    renderForm();

    await user.click(screen.getByRole("button", { name: "Close form" }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("should display an API error when submission fails", async () => {
    const user = userEvent.setup();

    onSubmit.mockRejectedValueOnce({
      response: {
        data: {
          message: "A collection with this name already exists.",
        },
      },
    });

    renderForm();

    await user.type(
      screen.getByPlaceholderText("e.g. Programming Resources"),
      "Java Resources",
    );

    await user.click(screen.getByRole("button", { name: "Create Collection" }));

    expect(
      await screen.findByText("A collection with this name already exists."),
    ).toBeInTheDocument();

    expect(onClose).not.toHaveBeenCalled();
  });

  it("should display a fallback error when submission fails without an API message", async () => {
    const user = userEvent.setup();

    onSubmit.mockRejectedValueOnce(new Error("Network error"));

    renderForm();

    await user.type(
      screen.getByPlaceholderText("e.g. Programming Resources"),
      "Java Resources",
    );

    await user.click(screen.getByRole("button", { name: "Create Collection" }));

    expect(
      await screen.findByText("Unable to save collection. Please try again."),
    ).toBeInTheDocument();
  });

  it("should display the description character count", async () => {
    const user = userEvent.setup();

    renderForm();

    await user.type(
      screen.getByPlaceholderText("Describe what this collection contains..."),
      "Testing",
    );

    expect(screen.getByText("7/500")).toBeInTheDocument();
  });

  it("should disable the submit button while saving", async () => {
    const user = userEvent.setup();

    let resolveSubmit;

    onSubmit.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveSubmit = resolve;
        }),
    );

    renderForm();

    await user.type(
      screen.getByPlaceholderText("e.g. Programming Resources"),
      "Java Resources",
    );

    await user.click(screen.getByRole("button", { name: "Create Collection" }));

    expect(
      await screen.findByRole("button", { name: "Saving..." }),
    ).toBeDisabled();

    resolveSubmit();

    await waitFor(() => {
      expect(onClose).toHaveBeenCalled();
    });
  });
});
