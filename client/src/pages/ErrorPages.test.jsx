import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import NotFound from "./NotFound";
import Forbidden from "./Forbidden";
import Unauthorized from "./Unauthorized";
import ServerError from "./ServerError";
import TooManyRequests from "./TooManyRequests";
import Maintenance from "./Maintenance";
import SessionExpired from "./SessionExpired";
import Offline from "./Offline";
import BadRequest from "./BadRequest";
import Conflict from "./Conflict";
import Gone from "./Gone";
import BadGateway from "./BadGateway";
import Welcome from "./Welcome";

const renderWithRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe("Error & status pages", () => {
  it("should render the NotFound (404) page with navigation actions", () => {
    renderWithRouter(<NotFound />);

    expect(
      screen.getByRole("heading", { name: "This link drifted out of the vault" })
    ).toBeInTheDocument();
    expect(screen.getByText("Error 404 • Broken Link")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to Dashboard" })
    ).toHaveAttribute("href", "/dashboard");
    expect(
      screen.getByRole("link", { name: "Shared Collections" })
    ).toHaveAttribute("href", "/shared");
  });

  it("should render the Forbidden (403) page with navigation actions", () => {
    renderWithRouter(<Forbidden />);

    expect(
      screen.getByRole("heading", { name: "This vault chamber is sealed" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Error 403 • Access Forbidden")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Return to Dashboard" })
    ).toHaveAttribute("href", "/dashboard");
  });

  it("should render the Unauthorized (401) page with login and register actions", () => {
    renderWithRouter(<Unauthorized />);

    expect(
      screen.getByRole("heading", { name: "We need your vault key first" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Error 401 • Sign In Required")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Sign In to Unlock" })
    ).toHaveAttribute("href", "/login");
    expect(
      screen.getByRole("link", { name: "Create Account" })
    ).toHaveAttribute("href", "/register");
  });

  it("should render the ServerError (500) page and invoke retry handler", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();

    renderWithRouter(<ServerError onRetry={onRetry} />);

    expect(
      screen.getByRole("heading", {
        name: "Our vault gears jammed for a moment",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Error 500 • Server Hiccup")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Try Again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("should render the TooManyRequests (429) page", () => {
    renderWithRouter(<TooManyRequests />);

    expect(
      screen.getByRole("heading", {
        name: "Easy there — let the vault cool down",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Error 429 • Rate Limited")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to Sign In" })
    ).toHaveAttribute("href", "/login");
  });

  it("should render the Maintenance (503) page", () => {
    renderWithRouter(<Maintenance />);

    expect(
      screen.getByRole("heading", {
        name: "We're polishing and upgrading the vault",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Error 503 • Maintenance")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Check Again" })
    ).toBeInTheDocument();
  });

  it("should render the SessionExpired (440) page", () => {
    renderWithRouter(<SessionExpired />);

    expect(
      screen.getByRole("heading", { name: "Your vault auto-locked for safety" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Sign In Again" })
    ).toHaveAttribute("href", "/login");
  });

  it("should render the Offline page", () => {
    renderWithRouter(<Offline />);

    expect(
      screen.getByRole("heading", { name: "You're currently disconnected" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Reconnect" })
    ).toBeInTheDocument();
  });

  it("should render the BadRequest (400) page", () => {
    renderWithRouter(<BadRequest />);

    expect(
      screen.getByRole("heading", { name: "That link looks a bit tangled" })
    ).toBeInTheDocument();
    expect(screen.getByText("Error 400 • Bad Request")).toBeInTheDocument();
  });

  it("should render the Conflict (409) page", () => {
    renderWithRouter(<Conflict />);

    expect(
      screen.getByRole("heading", {
        name: "That entry is already in your vault",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Open My Collections" })
    ).toHaveAttribute("href", "/collections");
  });

  it("should render the Gone (410) page", () => {
    renderWithRouter(<Gone />);

    expect(
      screen.getByRole("heading", {
        name: "This shared vault is gone for good",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Error 410 • Permanently Gone")
    ).toBeInTheDocument();
  });

  it("should render the BadGateway (502) page", () => {
    renderWithRouter(<BadGateway />);

    expect(
      screen.getByRole("heading", { name: "Our upstream vault didn't respond" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Retry Connection" })
    ).toBeInTheDocument();
  });

  it("should render the Welcome showcase page", () => {
    renderWithRouter(<Welcome />);

    expect(
      screen.getByRole("heading", {
        name: /Save every great link inside LinkVault/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Create Free Account" })
    ).toHaveAttribute("href", "/register");
    expect(
      screen.getByRole("link", { name: "Explore Shared Collections" })
    ).toHaveAttribute("href", "/shared");
  });
});
