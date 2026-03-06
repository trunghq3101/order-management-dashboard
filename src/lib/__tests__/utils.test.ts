import { describe, it, expect } from "vitest";
import { formatCurrency, formatDate, cn } from "../utils";

describe("formatCurrency", () => {
  it("formats a number as USD currency", () => {
    expect(formatCurrency(1234.56)).toBe("$1,234.56");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0.00");
  });

  it("formats small amounts", () => {
    expect(formatCurrency(0.99)).toBe("$0.99");
  });
});

describe("formatDate", () => {
  it("formats an ISO date string", () => {
    expect(formatDate("2025-01-15")).toBe("Jan 15, 2025");
  });

  it("formats another date", () => {
    expect(formatDate("2025-12-25")).toBe("Dec 25, 2025");
  });
});

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("px-2", "py-1")).toBe("px-2 py-1");
  });

  it("handles conflicting tailwind classes", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });

  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "extra")).toBe("base extra");
  });
});
