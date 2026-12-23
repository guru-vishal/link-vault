import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Collections from "./Collections";
import { ToastProvider } from "../context/ToastContext";

import {
  getCollections,
  createCollection,
  updateCollection,
  deleteCollection,
  updateCollectionVisibility,
} from "../services/collectionService";

vi.mock("../services/collectionService", () => ({
  getCollections: vi.fn(),
  createCollection: vi.fn(),
  updateCollection: vi.fn(),
  deleteCollection: vi.fn(),
  updateCollectionVisibility: vi.fn(),
}));

const mockCollection = {
  _id: "collection-1",
  name: "Development Resources",
  description: "Useful development resources",
  visibility: "private",
  bookmarkCount: 5,
  shareId: null,
};

describe("Collections page", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    getCollections.mockResolvedValue({
      collections: [mockCollection],
    });

    createCollection.mockResolvedValue({
      collection: {
        ...mockCollection,
        _id: "collection-2",
        name: "New Collection",
      },
    });

    updateCollection.mockResolvedValue({
      collection: {
        ...mockCollection,
        name: "Updated Collection",
      },
    });

    deleteCollection.mockResolvedValue({});

    updateCollectionVisibility.mockResolvedValue({
      collection: {
        ...mockCollection,
        visibility: "public",
        shareId: "a".repeat(64),
      },
    });

    vi.spyOn(window, "confirm").mockReturnValue(true);
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  it("should display the page heading", async () => {
    render(<Collections />);

    expect(
      screen.getByRole("heading", { name: "My Collections" }),
    ).toBeInTheDocument();

    await screen.findByText("Development Resources");
  });

  it("should load and display collections", async () => {
    render(<Collections />);

    expect(
      await screen.findByText("Development Resources"),
    ).toBeInTheDocument();

    expect(getCollections).toHaveBeenCalledTimes(1);
    expect(
      screen.getByText("Useful development resources"),
    ).toBeInTheDocument();
  });

  it("should display an empty state when no collections exist", async () => {
    getCollections.mockResolvedValueOnce({ collections: [] });

    render(<Collections />);

    expect(await screen.findByText("No collections yet")).toBeInTheDocument();
  });

  it("should display an error when loading collections fails", async () => {
    getCollections.mockRejectedValueOnce({
      response: {
        data: {
          message: "Unable to retrieve collections",
        },
      },
    });

    render(<Collections />);

    expect(
      await screen.findByText("Unable to retrieve collections"),
    ).toBeInTheDocument();
  });

  it("should display a fallback error when loading fails without an API message", async () => {
    getCollections.mockRejectedValueOnce(new Error("Network error"));

    render(<Collections />);

    expect(
      await screen.findByText("Unable to load collections."),
    ).toBeInTheDocument();
  });

  it("should open the create collection form", async () => {
    const user = userEvent.setup();

    render(<Collections />);

    await screen.findByText("Development Resources");

    await user.click(screen.getByRole("button", { name: "New Collection" }));

    expect(
      screen.getByRole("heading", { name: "Create Collection" }),
    ).toBeInTheDocument();
  });

  it("should create a collection and reload the list", async () => {
    const user = userEvent.setup();

    render(<Collections />);

    await screen.findByText("Development Resources");

    await user.click(screen.getByRole("button", { name: "New Collection" }));

    await user.type(
      document.querySelector('input[name="name"]'),
      "  New Collection  ",
    );

    await user.type(
      document.querySelector('textarea[name="description"]'),
      "  A collection for testing  ",
    );

    await user.click(screen.getByRole("button", { name: "Create Collection" }));

    await waitFor(() => {
      expect(createCollection).toHaveBeenCalledWith({
        name: "New Collection",
        description: "A collection for testing",
      });
    });

    await waitFor(() => {
      expect(getCollections).toHaveBeenCalledTimes(2);
    });

    expect(
      screen.queryByRole("heading", { name: "Create Collection" }),
    ).not.toBeInTheDocument();
  });

  it("should edit an existing collection", async () => {
    const user = userEvent.setup();

    render(<Collections />);

    await screen.findByText("Development Resources");

    await user.click(screen.getByRole("button", { name: "Edit collection" }));

    const nameInput = document.querySelector('input[name="name"]');

    await user.clear(nameInput);
    await user.type(nameInput, "Updated Collection");

    await user.click(screen.getByRole("button", { name: "Save Changes" }));

    await waitFor(() => {
      expect(updateCollection).toHaveBeenCalledWith("collection-1", {
        name: "Updated Collection",
        description: "Useful development resources",
      });
    });
  });

  it("should cancel collection deletion when confirmation is rejected", async () => {
    const user = userEvent.setup();

    render(<Collections />);

    await screen.findByText("Development Resources");

    await user.click(screen.getByRole("button", { name: "Delete collection" }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Delete this collection? Its bookmarks will remain in your account but will no longer belong to this collection.",
      ),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(deleteCollection).not.toHaveBeenCalled();
  });

  it("should delete a collection after confirmation", async () => {
    const user = userEvent.setup();

    render(<Collections />);

    await screen.findByText("Development Resources");

    await user.click(screen.getByRole("button", { name: "Delete collection" }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Delete" }));

    await waitFor(() => {
      expect(deleteCollection).toHaveBeenCalledWith("collection-1");
    });

    await waitFor(() => {
      expect(getCollections).toHaveBeenCalledTimes(2);
    });
  });

  it("should update collection visibility", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Collections />
      </MemoryRouter>,
    );

    await screen.findByText("Development Resources");

    await user.selectOptions(screen.getByRole("combobox"), "public");

    await waitFor(() => {
      expect(updateCollectionVisibility).toHaveBeenCalledWith(
        "collection-1",
        "public",
      );
    });
  });

  it("should copy a public collection link", async () => {
    const user = userEvent.setup();

    const publicCollection = {
      ...mockCollection,
      visibility: "public",
      shareId: "a".repeat(64),
    };

    getCollections.mockResolvedValueOnce({
      collections: [publicCollection],
    });

    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });

    render(
      <MemoryRouter>
        <ToastProvider>
          <Collections />
        </ToastProvider>
      </MemoryRouter>,
    );

    await screen.findByText("Development Resources");

    await user.click(screen.getByRole("button", { name: "Copy link" }));

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        `${window.location.origin}/shared/${"a".repeat(64)}`,
      );
    });

    expect(
      await screen.findByText("Public collection link copied!"),
    ).toBeInTheDocument();
  });

  it("should refresh the collection list", async () => {
    const user = userEvent.setup();

    render(<Collections />);

    await screen.findByText("Development Resources");

    await user.click(
      screen.getByRole("button", { name: "Refresh collections" }),
    );

    await waitFor(() => {
      expect(getCollections).toHaveBeenCalledTimes(2);
    });
  });

  it("should dismiss the displayed error", async () => {
    const user = userEvent.setup();

    getCollections.mockRejectedValueOnce({
      response: {
        data: {
          message: "Collection loading failed",
        },
      },
    });

    render(<Collections />);

    expect(
      await screen.findByText("Collection loading failed"),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /dismiss/i }));

    expect(
      screen.queryByText("Collection loading failed"),
    ).not.toBeInTheDocument();
  });
});
