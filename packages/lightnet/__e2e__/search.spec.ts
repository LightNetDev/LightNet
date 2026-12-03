import { expect } from "@playwright/test"

import { test } from "./basics-fixture"

test("Search should have heading section and URL", async ({
  page,
  lightnet,
}) => {
  const ln = await lightnet()

  await page.getByLabel("Search").click()
  await expect(page).toHaveURL(ln.resolveURL("/en/media/"))
  // Next to the filter sidebar, the results count replaces the visible title,
  // but the title stays the page heading for assistive technology.
  await expect(
    page.getByRole("heading", { level: 1, name: "Search" }),
  ).toBeAttached()
  await expect(page.getByRole("heading", { name: /^Results/ })).toBeVisible()
})

test("Search should show the title above the results on narrow screens", async ({
  page,
  lightnet,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await lightnet("/en/media/")

  await expect(
    page.getByRole("heading", { level: 1, name: "Search" }),
  ).toBeVisible()
  await expect(page.getByRole("heading", { name: /^Results/ })).toBeHidden()
})
