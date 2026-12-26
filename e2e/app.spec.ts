import { expect, test } from "@playwright/test"

test("home page loads with 200 and no uncaught errors", async ({ page }) => {
  const pageErrors: string[] = []
  page.on("pageerror", (error) => {
    pageErrors.push(error.message)
  })

  const response = await page.goto("/")
  expect(response?.status()).toBe(200)
  await expect(
    page.getByRole("heading", { name: /Effortlessly encode and decode Base64/i })
  ).toBeVisible()
  expect(pageErrors).toEqual([])
})

test("encoding plain text updates encoded output", async ({ page }) => {
  await page.goto("/")
  await page.locator("#decoded-data").fill("Hello FuelPulse")
  await expect(page.locator("#encoded-data")).toHaveValue("SGVsbG8gRnVlbFB1bHNl")
})

test("decoding base64 updates decoded output", async ({ page }) => {
  await page.goto("/")
  await page.locator("#encoded-data").fill("SGVsbG8gRnVlbFB1bHNl")
  await expect(page.locator("#decoded-data")).toHaveValue("Hello FuelPulse")
})

test("invalid base64 input is handled gracefully", async ({ page }) => {
  const pageErrors: string[] = []
  page.on("pageerror", (error) => {
    pageErrors.push(error.message)
  })

  await page.goto("/")
  await page.locator("#encoded-data").fill("!!!notbase64!!!")
  await expect(page.getByRole("status")).toContainText(
    /may not be valid Base64/i
  )
  expect(pageErrors).toEqual([])
})

test("mobile viewport renders without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")

  const hasHorizontalOverflow = await page.evaluate(() => {
    const root = document.documentElement
    return root.scrollWidth > root.clientWidth
  })

  expect(hasHorizontalOverflow).toBe(false)
})