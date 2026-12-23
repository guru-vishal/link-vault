import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

function TestComponent() {
  return (
    <div>
      <h1>LinkVault</h1>
      <p>Your personal knowledge vault.</p>
    </div>
  );
}

describe("Frontend testing environment", () => {
  it("should render a React component", () => {
    render(<TestComponent />);

    expect(
      screen.getByRole("heading", { name: "LinkVault" })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Your personal knowledge vault.")
    ).toBeInTheDocument();
  });
});