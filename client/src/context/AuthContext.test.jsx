import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";

import { AuthProvider, useAuth } from "./AuthContext";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from "../services/authService";

// Mock the authentication API
vi.mock("../services/authService", () => ({
  registerUser: vi.fn(),
  loginUser: vi.fn(),
  getCurrentUser: vi.fn(),
  logoutUser: vi.fn(),
}));

const mockUser = {
  _id: "user123",
  name: "Test User",
  email: "test@example.com",
};

const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

describe("AuthContext", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    // Simulate an unauthenticated session (HTTP 401)
    getCurrentUser.mockRejectedValue(new Error("Not authenticated"));
  });

  // Test 1: Initial loading state
  it("should initialize with loading enabled", async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper,
    });

    expect(result.current.loading).toBe(true);
    expect(result.current.user).toBe(null);
    expect(result.current.isAuthenticated).toBe(false);

    // Wait for session restoration to finish
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
  });

  // Test 2: Restore an existing session
  it("should restore an existing user session", async () => {
    getCurrentUser.mockResolvedValue({
      user: mockUser,
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.user).toEqual(mockUser);
    expect(result.current.isAuthenticated).toBe(true);
  });

  // Test 3: Handle an unauthenticated session
  it("should handle an unauthenticated user", async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.user).toBe(null);
    expect(result.current.isAuthenticated).toBe(false);
  });

  // Test 4: Handle session restoration failure
  it("should handle session restoration failure", async () => {
    getCurrentUser.mockRejectedValue(new Error("Session expired"));

    const { result } = renderHook(() => useAuth(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.user).toBe(null);
    expect(result.current.isAuthenticated).toBe(false);
  });

  // Test 5: Successful login
  it("should authenticate the user after successful login", async () => {
    loginUser.mockResolvedValue({
      user: mockUser,
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    await act(async () => {
      await result.current.login({
        email: "test@example.com",
        password: "password123",
      });
    });

    expect(loginUser).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password123",
    });

    expect(result.current.user).toEqual(mockUser);
    expect(result.current.isAuthenticated).toBe(true);
  });

  // Test 6: Successful registration
  it("should authenticate the user after successful registration", async () => {
    registerUser.mockResolvedValue({
      user: mockUser,
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    const userData = {
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    };

    await act(async () => {
      await result.current.register(userData);
    });

    expect(registerUser).toHaveBeenCalledWith(userData);

    expect(result.current.user).toEqual(mockUser);
    expect(result.current.isAuthenticated).toBe(true);
  });

  // Test 7: Successful logout
  it("should clear the user after successful logout", async () => {
    getCurrentUser.mockResolvedValue({
      user: mockUser,
    });

    logoutUser.mockResolvedValue({});

    const { result } = renderHook(() => useAuth(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(true);
    });

    await act(async () => {
      await result.current.logout();
    });

    expect(logoutUser).toHaveBeenCalled();

    expect(result.current.user).toBe(null);
    expect(result.current.isAuthenticated).toBe(false);
  });

  // Test 8: Logout failure
  it("should clear the user even when logout API fails", async () => {
    getCurrentUser.mockResolvedValue({
      user: mockUser,
    });

    logoutUser.mockRejectedValue(new Error("Logout request failed"));

    const { result } = renderHook(() => useAuth(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(true);
    });

    let logoutError;

    await act(async () => {
      try {
        await result.current.logout();
      } catch (error) {
        logoutError = error;
      }
    });

    expect(logoutError.message).toBe("Logout request failed");

    expect(result.current.user).toBe(null);
    expect(result.current.isAuthenticated).toBe(false);
  });

  // Test 9: Prevent hook usage outside provider
  it("should throw an error when useAuth is used outside AuthProvider", () => {
    expect(() => {
      renderHook(() => useAuth());
    }).toThrow("useAuth must be used inside AuthProvider");
  });
});
