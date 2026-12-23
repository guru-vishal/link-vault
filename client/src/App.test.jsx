import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Outlet } from "react-router-dom";

import App from "./App";

const { mockUseAuth, mockGetCurrentUser } = vi.hoisted(() => ({
  mockUseAuth: vi.fn(),
  mockGetCurrentUser: vi.fn(),
}));

vi.mock("./context/AuthContext", () => ({
  useAuth: mockUseAuth,
  AuthProvider: ({ children }) => children,
}));

vi.mock("./services/authService", () => ({
  getCurrentUser: mockGetCurrentUser,
}));

vi.mock("./pages/Login", () => ({
  default: () => <h1>Login Page</h1>,
}));

vi.mock("./pages/Register", () => ({
  default: () => <h1>Register Page</h1>,
}));

vi.mock("./pages/Dashboard", () => ({
  default: () => <h1>Dashboard Page</h1>,
}));

vi.mock("./pages/Bookmarks", () => ({
  default: () => <h1>Bookmarks Page</h1>,
}));

vi.mock("./pages/Collections", () => ({
  default: () => <h1>Collections Page</h1>,
}));

vi.mock("./pages/SharedCollection", () => ({
  default: () => <h1>Public Shared Collection</h1>,
}));

vi.mock("./pages/SharedCollections", () => ({
  default: ({ embedded }) => (
    <h1>
      {embedded ? "Embedded Shared Collections" : "Public Shared Collections"}
    </h1>
  ),
}));

vi.mock("./pages/Tags", () => ({
  default: () => <h1>Tags Page</h1>,
}));

vi.mock("./pages/NotFound", () => ({
  default: () => <h1>404 Not Found Page</h1>,
}));

vi.mock("./pages/Forbidden", () => ({
  default: () => <h1>403 Forbidden Page</h1>,
}));

vi.mock("./pages/Unauthorized", () => ({
  default: () => <h1>401 Unauthorized Page</h1>,
}));

vi.mock("./components/layout/AppLayout", () => ({
  default: () => (
    <div>
      <nav>Application Layout</nav>
      <Outlet />
    </div>
  ),
}));

const renderApp = (initialEntry, auth = {}) => {
  mockUseAuth.mockReturnValue({
    user: null,
    loading: false,
    ...auth,
  });

  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  );
};

describe("App routing integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should allow unauthenticated users to access public shared collections", () => {
    renderApp("/shared/abcdef123456");

    expect(
      screen.getByRole("heading", {
        name: "Public Shared Collection",
      }),
    ).toBeInTheDocument();

    expect(screen.queryByText("Login Page")).not.toBeInTheDocument();
  });

  it("should allow unauthenticated users to browse the shared collections directory", () => {
    renderApp("/shared");

    expect(
      screen.getByRole("heading", {
        name: "Public Shared Collections",
      }),
    ).toBeInTheDocument();
  });

  it("should show embedded shared collections inside the app layout for authenticated users", () => {
    renderApp("/shared-collections", {
      user: { _id: "user123", name: "Test User" },
    });

    expect(
      screen.getByRole("heading", {
        name: "Embedded Shared Collections",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Application Layout")).toBeInTheDocument();
  });

  it("should protect the dashboard route", () => {
    renderApp("/dashboard");

    expect(
      screen.getByRole("heading", { name: "Login Page" }),
    ).toBeInTheDocument();

    expect(screen.queryByText("Dashboard Page")).not.toBeInTheDocument();
  });

  it("should protect the bookmarks route", () => {
    renderApp("/bookmarks");

    expect(
      screen.getByRole("heading", { name: "Login Page" }),
    ).toBeInTheDocument();
  });

  it("should protect the collections route", () => {
    renderApp("/collections");

    expect(
      screen.getByRole("heading", { name: "Login Page" }),
    ).toBeInTheDocument();
  });

  it("should allow authenticated users to access the dashboard", () => {
    renderApp("/dashboard", {
      user: {
        _id: "user123",
        name: "Test User",
      },
    });

    expect(
      screen.getByRole("heading", { name: "Dashboard Page" }),
    ).toBeInTheDocument();

    expect(screen.getByText("Application Layout")).toBeInTheDocument();
  });

  it("should allow unauthenticated users to access login", () => {
    renderApp("/login");

    expect(
      screen.getByRole("heading", { name: "Login Page" }),
    ).toBeInTheDocument();
  });

  it("should render NotFound page for unknown routes", () => {
    renderApp("/some/missing/page");

    expect(
      screen.getByRole("heading", { name: "404 Not Found Page" }),
    ).toBeInTheDocument();
  });

  it("should render Forbidden page for /forbidden", () => {
    renderApp("/forbidden");

    expect(
      screen.getByRole("heading", { name: "403 Forbidden Page" }),
    ).toBeInTheDocument();
  });

  it("should render Unauthorized page for /unauthorized", () => {
    renderApp("/unauthorized");

    expect(
      screen.getByRole("heading", { name: "401 Unauthorized Page" }),
    ).toBeInTheDocument();
  });
});
