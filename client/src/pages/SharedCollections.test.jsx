import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import SharedCollections from "./SharedCollections";
import { ToastProvider } from "../context/ToastContext";
import { getPublicCollections } from "../services/collectionService";

vi.mock("../services/collectionService", () => ({
  getPublicCollections: vi.fn(),
}));

const sampleCollections = [
  {
    _id: "col-1",
    name: "Frontend Mastery",
    description: "Curated React, CSS, and accessibility links.",
    shareId: "a".repeat(64),
    bookmarkCount: 8,
  },
  {
    _id: "col-2",
    name: "Backend Architecture",
    description: "",
    shareId: "b".repeat(64),
    bookmarkCount: 3,
  },
];

const renderPage = (props = {}) =>
  render(
    <MemoryRouter>
      <ToastProvider>
        <SharedCollections {...props} />
      </ToastProvider>
    </MemoryRouter>
  );

describe("SharedCollections directory page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getPublicCollections.mockResolvedValue({
      collections: sampleCollections,
      pagination: { page: 1, limit: 12, total: 2, totalPages: 1 },
    });
  });

  it("should list public collections with bookmark counts and open links", async () => {
    renderPage();

    expect(await screen.findByText("Frontend Mastery")).toBeInTheDocument();
    expect(screen.getByText("Backend Architecture")).toBeInTheDocument();
    expect(screen.getByText("8 bookmark(s)")).toBeInTheDocument();
    expect(
      screen.getByText("Explore this collection of resources.")
    ).toBeInTheDocument();

    const openLinks = screen.getAllByRole("link", { name: /Open collection/i });
    expect(openLinks[0]).toHaveAttribute("href", `/shared/${"a".repeat(64)}`);
  });

  it("should use the embedded detail route when rendered inside AppLayout", async () => {
    renderPage({ embedded: true });

    await screen.findByText("Frontend Mastery");
    const openLinks = screen.getAllByRole("link", { name: /Open collection/i });
    expect(openLinks[0]).toHaveAttribute(
      "href",
      `/shared-collections/${"a".repeat(64)}`
    );
  });

  it("should pass search query to the API", async () => {
    const user = userEvent.setup();
    renderPage();

    await screen.findByText("Frontend Mastery");
    await user.type(
      screen.getByPlaceholderText("Search shared collections..."),
      "frontend"
    );

    await waitFor(() => {
      expect(getPublicCollections).toHaveBeenCalledWith(
        expect.objectContaining({ search: "frontend", page: 1, limit: 12 })
      );
    });
  });

  it("should copy the share link and show a toast notification", async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    renderPage();

    await screen.findByText("Frontend Mastery");
    const copyButtons = screen.getAllByRole("button", { name: "Copy link" });
    await user.click(copyButtons[0]);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        `${window.location.origin}/shared/${"a".repeat(64)}`
      );
    });

    expect(
      await screen.findByText("Public collection link copied!")
    ).toBeInTheDocument();
  });

  it("should display an empty state when no public collections exist", async () => {
    getPublicCollections.mockResolvedValue({
      collections: [],
      pagination: { page: 1, limit: 12, total: 0, totalPages: 1 },
    });

    renderPage();

    expect(
      await screen.findByText("No shared collections yet")
    ).toBeInTheDocument();
  });
});
