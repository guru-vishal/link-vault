import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  MemoryRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";

const { mockUseAuth } = vi.hoisted(() => ({
  mockUseAuth: vi.fn(),
}));

vi.mock("../../context/AuthContext", () => ({
  useAuth: mockUseAuth,
}));

const mockUser = {
  _id: "user123",
  name: "Test User",
  email: "test@example.com",
};

const Dashboard = () => <h1>Dashboard Page</h1>;

const Login = () => {
  const location = useLocation();

  return (
    <div>
      <h1>Login Page</h1>
      <p data-testid="redirect-from">
        {location.state?.from?.pathname || "No previous location"}
      </p>
    </div>
  );
};

const Bookmarks = () => <h1>Bookmarks Page</h1>;

const renderProtectedRoute = (initialEntry = "/bookmarks") => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        <Route path="/login" element={<Login />} />
      </Routes>
    </MemoryRouter>
  );
};

const renderGuestRoute = (initialEntry = "/login") => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<h1>Register Page</h1>} />
        </Route>

        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </MemoryRouter>
  );
};

describe("ProtectedRoute", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should display loading indicator while authentication is loading", () => {
    mockUseAuth.mockReturnValue({
      user: null,
      loading: true,
    });

    const { container } = renderProtectedRoute();

    expect(container.querySelector(".animate-spin")).toBeInTheDocument();
    expect(screen.queryByText("Bookmarks Page")).not.toBeInTheDocument();
    expect(screen.queryByText("Login Page")).not.toBeInTheDocument();
  });

  it("should redirect unauthenticated users to login", () => {
    mockUseAuth.mockReturnValue({
      user: null,
      loading: false,
    });

    renderProtectedRoute();

    expect(
      screen.getByRole("heading", { name: "Login Page" })
    ).toBeInTheDocument();
  });

  it("should preserve the requested location during redirection", () => {
    mockUseAuth.mockReturnValue({
      user: null,
      loading: false,
    });

    renderProtectedRoute("/bookmarks");

    expect(screen.getByTestId("redirect-from")).toHaveTextContent(
      "/bookmarks"
    );
  });

  it("should allow authenticated users to access protected pages", () => {
    mockUseAuth.mockReturnValue({
      user: mockUser,
      loading: false,
    });

    renderProtectedRoute();

    expect(
      screen.getByRole("heading", { name: "Bookmarks Page" })
    ).toBeInTheDocument();

    expect(screen.queryByText("Login Page")).not.toBeInTheDocument();
  });
});

describe("GuestRoute", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should display loading indicator while authentication is loading", () => {
    mockUseAuth.mockReturnValue({
      user: null,
      loading: true,
    });

    const { container } = renderGuestRoute();

    expect(container.querySelector(".animate-spin")).toBeInTheDocument();
    expect(screen.queryByText("Login Page")).not.toBeInTheDocument();
  });

  it("should allow unauthenticated users to access guest pages", () => {
    mockUseAuth.mockReturnValue({
      user: null,
      loading: false,
    });

    renderGuestRoute();

    expect(
      screen.getByRole("heading", { name: "Login Page" })
    ).toBeInTheDocument();
  });

  it("should allow unauthenticated users to access registration", () => {
    mockUseAuth.mockReturnValue({
      user: null,
      loading: false,
    });

    renderGuestRoute("/register");

    expect(
      screen.getByRole("heading", { name: "Register Page" })
    ).toBeInTheDocument();
  });

  it("should redirect authenticated users to dashboard", () => {
    mockUseAuth.mockReturnValue({
      user: mockUser,
      loading: false,
    });

    renderGuestRoute();

    expect(
      screen.getByRole("heading", { name: "Dashboard Page" })
    ).toBeInTheDocument();

    expect(screen.queryByText("Login Page")).not.toBeInTheDocument();
  });
});