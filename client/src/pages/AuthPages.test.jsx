import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  MemoryRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Login from "./Login";
import Register from "./Register";

const { mockLogin, mockRegister } = vi.hoisted(() => ({
  mockLogin: vi.fn(),
  mockRegister: vi.fn(),
}));

vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    login: mockLogin,
    register: mockRegister,
  }),
}));

const LocationDisplay = () => {
  const location = useLocation();

  return (
    <div data-testid="current-location">
      {location.pathname}
    </div>
  );
};

const renderAuthPage = (page, initialEntry = "/login") => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/login" element={page === "login" ? <Login /> : <Register />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<LocationDisplay />} />
        <Route path="/bookmarks" element={<LocationDisplay />} />
      </Routes>
    </MemoryRouter>
  );
};

describe("Login Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render login form fields and button", () => {
    renderAuthPage("login");

    expect(
      screen.getByRole("heading", { name: "LinkVault" })
    ).toBeInTheDocument();

    expect(screen.getByPlaceholderText("you@example.com")).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Enter your password")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Sign In" })
    ).toBeInTheDocument();
  });

  it("should login successfully and navigate to dashboard", async () => {
    const user = userEvent.setup();

    mockLogin.mockResolvedValue({
      user: {
        _id: "user123",
        email: "test@example.com",
      },
    });

    renderAuthPage("login");

    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "test@example.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123"
    );

    await user.click(screen.getByRole("button", { name: "Sign In" }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "password123",
      });
    });

    expect(await screen.findByTestId("current-location")).toHaveTextContent(
      "/dashboard"
    );
  });

  it("should redirect to the originally requested page after login", async () => {
    const user = userEvent.setup();

    mockLogin.mockResolvedValue({ user: { _id: "user123" } });

    renderAuthPage("login", {
      pathname: "/login",
      state: {
        from: {
          pathname: "/bookmarks",
        },
      },
    });

    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "test@example.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123"
    );

    await user.click(screen.getByRole("button", { name: "Sign In" }));

    expect(await screen.findByTestId("current-location")).toHaveTextContent(
      "/bookmarks"
    );
  });

  it("should display API error message when login fails", async () => {
    const user = userEvent.setup();

    mockLogin.mockRejectedValue({
      response: {
        data: {
          message: "Invalid email or password",
        },
      },
    });

    renderAuthPage("login");

    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "test@example.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "wrongpassword"
    );

    await user.click(screen.getByRole("button", { name: "Sign In" }));

    expect(
      await screen.findByText("Invalid email or password")
    ).toBeInTheDocument();
  });

  it("should disable the submit button while login is processing", async () => {
    const user = userEvent.setup();

    let resolveLogin;

    mockLogin.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveLogin = resolve;
        })
    );

    renderAuthPage("login");

    await user.type(
      screen.getByPlaceholderText("you@example.com"),
      "test@example.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123"
    );

    await user.click(screen.getByRole("button", { name: "Sign In" }));

    expect(
      await screen.findByRole("button", { name: "Signing in..." })
    ).toBeDisabled();

    resolveLogin({ user: { _id: "user123" } });

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledTimes(1);
    });
  });
});

describe("Register Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render all registration fields", () => {
    renderAuthPage("register", "/register");

    expect(screen.getByPlaceholderText("Full name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email address")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Confirm password")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Create Account" })
    ).toBeInTheDocument();
  });

  it("should reject passwords shorter than 8 characters", async () => {
    const user = userEvent.setup();

    renderAuthPage("register", "/register");

    await user.type(screen.getByPlaceholderText("Full name"), "Test User");
    await user.type(
      screen.getByPlaceholderText("Email address"),
      "test@example.com"
    );
    await user.type(screen.getByPlaceholderText("Password"), "short");
    await user.type(
      screen.getByPlaceholderText("Confirm password"),
      "short"
    );

    await user.click(
      screen.getByRole("button", { name: "Create Account" })
    );

    expect(
      screen.getByText("Password must contain at least 8 characters.")
    ).toBeInTheDocument();

    expect(mockRegister).not.toHaveBeenCalled();
  });

  it("should reject mismatched passwords", async () => {
    const user = userEvent.setup();

    renderAuthPage("register", "/register");

    await user.type(screen.getByPlaceholderText("Full name"), "Test User");
    await user.type(
      screen.getByPlaceholderText("Email address"),
      "test@example.com"
    );
    await user.type(
      screen.getByPlaceholderText("Password"),
      "password123"
    );
    await user.type(
      screen.getByPlaceholderText("Confirm password"),
      "different123"
    );

    await user.click(
      screen.getByRole("button", { name: "Create Account" })
    );

    expect(
      screen.getByText("Passwords do not match.")
    ).toBeInTheDocument();

    expect(mockRegister).not.toHaveBeenCalled();
  });

  it("should register successfully and navigate to dashboard", async () => {
    const user = userEvent.setup();

    mockRegister.mockResolvedValue({
      user: {
        _id: "user123",
        name: "Test User",
        email: "test@example.com",
      },
    });

    renderAuthPage("register", "/register");

    await user.type(screen.getByPlaceholderText("Full name"), "  Test User  ");
    await user.type(
      screen.getByPlaceholderText("Email address"),
      " test@example.com "
    );
    await user.type(
      screen.getByPlaceholderText("Password"),
      "password123"
    );
    await user.type(
      screen.getByPlaceholderText("Confirm password"),
      "password123"
    );

    await user.click(
      screen.getByRole("button", { name: "Create Account" })
    );

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });
    });

    expect(await screen.findByTestId("current-location")).toHaveTextContent(
      "/dashboard"
    );
  });

  it("should display API error message when registration fails", async () => {
    const user = userEvent.setup();

    mockRegister.mockRejectedValue({
      response: {
        data: {
          message: "Email already exists",
        },
      },
    });

    renderAuthPage("register", "/register");

    await user.type(screen.getByPlaceholderText("Full name"), "Test User");
    await user.type(
      screen.getByPlaceholderText("Email address"),
      "test@example.com"
    );
    await user.type(
      screen.getByPlaceholderText("Password"),
      "password123"
    );
    await user.type(
      screen.getByPlaceholderText("Confirm password"),
      "password123"
    );

    await user.click(
      screen.getByRole("button", { name: "Create Account" })
    );

    expect(
      await screen.findByText("Email already exists")
    ).toBeInTheDocument();
  });
});