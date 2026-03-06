import { test, expect } from "@playwright/test";

test.describe("Order Management Dashboard", () => {
  test("home page loads and shows order list", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Order Management" })).toBeVisible();
    await expect(page.getByText("Showing")).toBeVisible();
  });

  test("clicking an order navigates to detail page", async ({ page }) => {
    await page.goto("/");
    await page.getByText("ORD-0001").click();
    await expect(page.getByRole("heading", { name: "ORD-0001" })).toBeVisible();
    await expect(page.getByText("Back to orders")).toBeVisible();
  });

  test("search filters orders", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder("Search orders...").fill("ORD-0001");
    await expect(page.getByText("Showing 1 of")).toBeVisible();
  });

  test("back link returns to order list", async ({ page }) => {
    await page.goto("/orders/ORD-0001");
    await page.getByText("Back to orders").click();
    await expect(page.getByRole("heading", { name: "Order Management" })).toBeVisible();
  });
});
