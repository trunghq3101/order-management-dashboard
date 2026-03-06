import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { StatusBadge } from "../status-badge";

describe("StatusBadge", () => {
  it("renders the correct label for processing status", () => {
    render(<StatusBadge status="processing" />);
    expect(screen.getByText("Processing")).toBeInTheDocument();
  });

  it("renders the correct label for shipped status", () => {
    render(<StatusBadge status="shipped" />);
    expect(screen.getByText("Shipped")).toBeInTheDocument();
  });

  it("renders the correct label for delivered status", () => {
    render(<StatusBadge status="delivered" />);
    expect(screen.getByText("Delivered")).toBeInTheDocument();
  });

  it("renders the correct label for cancelled status", () => {
    render(<StatusBadge status="cancelled" />);
    expect(screen.getByText("Cancelled")).toBeInTheDocument();
  });

  it("applies the correct CSS classes for each status", () => {
    const { rerender } = render(<StatusBadge status="processing" />);
    expect(screen.getByText("Processing").className).toContain("bg-yellow-100");

    rerender(<StatusBadge status="shipped" />);
    expect(screen.getByText("Shipped").className).toContain("bg-blue-100");

    rerender(<StatusBadge status="delivered" />);
    expect(screen.getByText("Delivered").className).toContain("bg-green-100");

    rerender(<StatusBadge status="cancelled" />);
    expect(screen.getByText("Cancelled").className).toContain("bg-red-100");
  });
});
