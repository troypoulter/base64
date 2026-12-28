import { expect, test } from "@playwright/test";

test("home loads and encode/decode round-trip works", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", {
      name: /Effortlessly encode and decode Base64/i,
    }),
  ).toBeVisible();

  await page.locator("#decoded-data").fill("Hello FuelPulse");
  await expect(page.locator("#encoded-data")).toHaveValue("SGVsbG8gRnVlbFB1bHNl");

  await page.locator("#encoded-data").fill("SGVsbG8gRnVlbFB1bHNl");
  await expect(page.locator("#decoded-data")).toHaveValue("Hello FuelPulse");

  expect(pageErrors).toEqual([]);
});

test("invalid base64 input is handled gracefully", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  await page.goto("/");
  await page.locator("#encoded-data").fill("!!!notbase64!!!");
  await expect(page.getByRole("status")).toContainText(/may not be valid Base64/i);
  expect(pageErrors).toEqual([]);
});
