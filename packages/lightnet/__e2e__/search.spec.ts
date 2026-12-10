import { expect, type Page } from "@playwright/test"

import { test } from "./basics-fixture"

/*
 * The basics fixture has three Media Items:
 * - Faithful Freestyle: Book, English, Christian Living, by Sk8 Ministries
 * - Kickflip Anleitung: Video, Deutsch, Teens, by Skiddy Skates
 * - Skate Sounds: Audio, English, Christian Living, by Sk8 Ministries
 */
const FAITHFUL_FREESTYLE = "Faithful Freestyle"
const KICKFLIP = "Kickflip Anleitung"
const SKATE_SOUNDS = "Skate Sounds"
const ALL_ITEMS = [FAITHFUL_FREESTYLE, KICKFLIP, SKATE_SOUNDS]

const NARROW_VIEWPORT = { width: 390, height: 844 }

const resultTitles = (page: Page) =>
  page.getByRole("main").locator("ol").getByRole("heading", { level: 3 })

const filterGroup = (page: Page, label: string) =>
  page.getByRole("group", { name: label })

const option = (page: Page, filter: string, label: string) =>
  filterGroup(page, filter).getByRole("radio", { name: label, exact: true })

const searchParam = (page: Page, param: string) =>
  new URL(page.url()).searchParams.get(param)

/** Search params with a value; empty ones count as cleared. */
const activeParams = (page: Page) =>
  [...new URL(page.url()).searchParams.entries()].filter(([, value]) => value)

async function expectResults(page: Page, titles: string[]) {
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: `Results (${titles.length})`,
    }),
  ).toBeVisible()
  await expect(resultTitles(page)).toHaveCount(titles.length)
  for (const title of titles) {
    await expect(resultTitles(page).filter({ hasText: title })).toBeVisible()
  }
}

async function expectNoResults(page: Page) {
  await expect(page.getByText("No results", { exact: true })).toBeVisible()
  await expect(resultTitles(page)).toHaveCount(0)
}

/** Opens a search page and waits until the index has loaded and the island is interactive. */
async function openSearch(
  lightnet: (path?: string) => Promise<unknown>,
  page: Page,
  path = "/en/media/",
) {
  await lightnet(path)
  await expect(
    page.getByRole("heading", { level: 2, name: /^Results \(\d+\)$/ }),
  ).toBeVisible()
}

test("Search should have heading section and URL", async ({
  page,
  lightnet,
}) => {
  const ln = await lightnet()

  await page.getByLabel("Search").click()
  await expect(page).toHaveURL(ln.resolveURL("/en/media/"))
  await expect(
    page.getByRole("heading", { level: 1, name: "Search" }),
  ).toBeVisible()
  await expect(page.getByRole("heading", { name: /^Results/ })).toBeVisible()
})

test("Search should show the title and results count on narrow screens", async ({
  page,
  lightnet,
}) => {
  await page.setViewportSize(NARROW_VIEWPORT)
  await lightnet("/en/media/")

  await expect(
    page.getByRole("heading", { level: 1, name: "Search" }),
  ).toBeVisible()
  await expect(page.getByRole("heading", { name: /^Results/ })).toBeVisible()
})

test.describe("wide layout", () => {
  test("shows the search input and filters in a sidebar", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)

    await expect(
      page.getByRole("heading", { level: 2, name: "Filters" }),
    ).toBeVisible()
    await expect(page.getByRole("button", { name: "Filters" })).toBeHidden()
    await expect(page.getByRole("searchbox")).toHaveCount(1)
    await expect(page.getByRole("searchbox")).toHaveAccessibleName("Search")

    await expect(filterGroup(page, "Language")).toBeVisible()
    await expect(filterGroup(page, "Type")).toBeVisible()
    await expect(filterGroup(page, "Category")).toBeVisible()
    await expect(option(page, "Type", "All types")).toBeChecked()

    // Categories without Media Items are not offered.
    await expect(option(page, "Category", "Theology")).toHaveCount(0)
    // Lists with up to five options are never collapsed.
    await expect(page.getByRole("button", { name: /^Show all/ })).toHaveCount(0)
    // Nothing to clear yet.
    await expect(page.getByRole("button", { name: "Clear all" })).toBeHidden()

    await expectResults(page, ALL_ITEMS)
  })

  test("matches every word of a search, each in any field", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)
    const search = page.getByRole("searchbox")

    // An author combined with a word from the title.
    await search.fill("Sk8 Sounds")
    await expectResults(page, [SKATE_SOUNDS])
    await expect.poll(() => searchParam(page, "search")).toBe("Sk8 Sounds")

    // The translated type combined with an author.
    await search.fill("Video Skiddy")
    await expectResults(page, [KICKFLIP])

    // Every word must match.
    await search.fill("Sk8 Kickflip")
    await expectNoResults(page)
  })

  test("narrows by language, type and title words typed into the search", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)
    const search = page.getByRole("searchbox")

    await search.fill("English")
    await expectResults(page, [FAITHFUL_FREESTYLE, SKATE_SOUNDS])

    await search.fill("English Book")
    await expectResults(page, [FAITHFUL_FREESTYLE])

    await search.fill("English Book Freestyle")
    await expectResults(page, [FAITHFUL_FREESTYLE])
    // Word order and case do not matter.
    await search.fill("freestyle book english")
    await expectResults(page, [FAITHFUL_FREESTYLE])

    // Every word must match the same Media Item.
    await search.fill("English Audio Freestyle")
    await expectNoResults(page)
    await search.fill("Deutsch Book Freestyle")
    await expectNoResults(page)

    await search.fill("Deutsch Video Kickflip")
    await expectResults(page, [KICKFLIP])
  })

  test("matches quoted words as a phrase within one field", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)
    const search = page.getByRole("searchbox")

    await search.fill('"Skate Sounds"')
    await expectResults(page, [SKATE_SOUNDS])

    // The author and a title word match as separate words, not as a phrase.
    await search.fill("Skiddy Kickflip")
    await expectResults(page, [KICKFLIP])
    await search.fill('"Skiddy Kickflip"')
    await expectNoResults(page)

    // A phrase combines with other words.
    await search.fill('"Skate Sounds" Sk8')
    await expectResults(page, [SKATE_SOUNDS])
  })

  test("disables options of other filters that would find nothing", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)

    await option(page, "Type", "Audio").check()
    await expectResults(page, [SKATE_SOUNDS])
    await expect.poll(() => searchParam(page, "type")).toBe("audio")

    await expect(option(page, "Language", "English")).toBeEnabled()
    await expect(option(page, "Language", "Deutsch")).toBeDisabled()
    await expect(option(page, "Category", "Christian Living")).toBeEnabled()
    await expect(option(page, "Category", "Teens")).toBeDisabled()
    // A filter's own selection does not narrow its options, so it can be switched.
    await expect(option(page, "Type", "Video")).toBeEnabled()
    await expect(option(page, "Type", "Book")).toBeEnabled()

    await option(page, "Type", "Video").check()
    await expectResults(page, [KICKFLIP])
    await expect(option(page, "Language", "Deutsch")).toBeEnabled()
    await expect(option(page, "Language", "English")).toBeDisabled()

    await option(page, "Type", "All types").check()
    await expectResults(page, ALL_ITEMS)
    await expect(option(page, "Language", "English")).toBeEnabled()
    await expect(option(page, "Category", "Teens")).toBeEnabled()
  })

  test("disables filter options that do not match the search", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)

    await page.getByRole("searchbox").fill("Kickflip")
    await expectResults(page, [KICKFLIP])

    await expect(option(page, "Language", "Deutsch")).toBeEnabled()
    await expect(option(page, "Language", "English")).toBeDisabled()
    await expect(option(page, "Type", "Video")).toBeEnabled()
    await expect(option(page, "Type", "Book")).toBeDisabled()
    await expect(option(page, "Type", "Audio")).toBeDisabled()
    await expect(option(page, "Category", "Christian Living")).toBeDisabled()
    // "All …" options are always available.
    await expect(option(page, "Type", "All types")).toBeEnabled()
  })

  test("keeps incompatible selections from a shared URL selectable", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page, "/en/media/?language=de&type=audio")

    await expectNoResults(page)
    await expect(option(page, "Language", "Deutsch")).toBeChecked()
    await expect(option(page, "Language", "Deutsch")).toBeEnabled()
    await expect(option(page, "Type", "Audio")).toBeChecked()
    await expect(option(page, "Type", "Audio")).toBeEnabled()

    // Switching one of them resolves the conflict.
    await option(page, "Type", "Video").check()
    await expectResults(page, [KICKFLIP])
  })

  test("offers to show all Media Items when nothing matches", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page, "/en/media/?search=Kickflip&type=book")

    await expectNoResults(page)
    await page.getByRole("button", { name: "Show all", exact: true }).click()

    await expectResults(page, ALL_ITEMS)
    await expect(page.getByRole("searchbox")).toHaveValue("")
    await expect(option(page, "Type", "All types")).toBeChecked()
    await expect.poll(() => activeParams(page)).toEqual([])
  })

  test("restores the search and filters from the URL after a reload", async ({
    page,
    lightnet,
  }) => {
    await openSearch(
      lightnet,
      page,
      "/en/media/?search=Sk8&category=christian-living",
    )

    await expect(page.getByRole("searchbox")).toHaveValue("Sk8")
    await expect(option(page, "Category", "Christian Living")).toBeChecked()
    await expectResults(page, [FAITHFUL_FREESTYLE, SKATE_SOUNDS])

    await option(page, "Type", "Book").check()
    await expectResults(page, [FAITHFUL_FREESTYLE])

    await page.reload()
    await expect(option(page, "Type", "Book")).toBeChecked()
    await expect(option(page, "Category", "Christian Living")).toBeChecked()
    await expect(page.getByRole("searchbox")).toHaveValue("Sk8")
    await expectResults(page, [FAITHFUL_FREESTYLE])
  })

  test("Clear all resets the search and every filter", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)
    const clearAll = page.getByRole("button", { name: "Clear all" })

    await page.getByRole("searchbox").fill("Sk8")
    await expect(clearAll).toBeVisible()
    await option(page, "Type", "Book").check()
    await option(page, "Language", "English").check()
    await expectResults(page, [FAITHFUL_FREESTYLE])

    await clearAll.click()

    await expect(page.getByRole("searchbox")).toHaveValue("")
    await expect(option(page, "Type", "All types")).toBeChecked()
    await expect(option(page, "Language", "All languages")).toBeChecked()
    await expectResults(page, ALL_ITEMS)
    await expect(clearAll).toBeHidden()
    await expect.poll(() => activeParams(page)).toEqual([])
  })

  test("Clear all right after typing is not undone by the pending search", async ({
    page,
    lightnet,
  }) => {
    // Comfortably longer than the search debounce.
    const pastDebounceMs = 1_000
    await page.clock.install()
    await openSearch(lightnet, page)
    // Paused time keeps the debounced search pending until the test runs the clock.
    await page.clock.pauseAt(await page.evaluate(() => Date.now()))
    const search = page.getByRole("searchbox")

    await option(page, "Type", "Book").check()
    // Clicking Clear all blurs the input before the debounced search runs.
    await search.fill("Kickflip")
    await page.getByRole("button", { name: "Clear all" }).click()

    await expect(search).toHaveValue("")
    await expectResults(page, ALL_ITEMS)
    await page.clock.runFor(pastDebounceMs)
    await expect(search).toHaveValue("")
    await expectResults(page, ALL_ITEMS)
    await expect.poll(() => activeParams(page)).toEqual([])

    // Without Clear all, running the clock applies the search, so the checks
    // above would have caught a pending update.
    await search.fill("Kickflip")
    await page.clock.runFor(pastDebounceMs)
    await expectResults(page, [KICKFLIP])
  })

  test("shows the language after the authors unless a language is filtered", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)
    const skateSounds = page.getByRole("link", {
      name: new RegExp(SKATE_SOUNDS),
    })

    await expect(skateSounds).toContainText("Sk8 Ministries · English")

    await option(page, "Language", "English").check()
    await expectResults(page, [FAITHFUL_FREESTYLE, SKATE_SOUNDS])
    await expect(skateSounds).toContainText("Sk8 Ministries")
    await expect(skateSounds).not.toContainText("English")
  })

  test("keeps the search when going back from a Media Item", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)

    await page.getByRole("searchbox").fill("Kickflip")
    await option(page, "Language", "Deutsch").check()
    await expect.poll(() => searchParam(page, "search")).toBe("Kickflip")

    await page.getByRole("link", { name: new RegExp(KICKFLIP) }).click()
    await expect(page).toHaveURL(/\/en\/media\/how-to-kickflip--de\/$/)

    await page.goBack()
    await expect(page.getByRole("searchbox")).toHaveValue("Kickflip")
    await expect(option(page, "Language", "Deutsch")).toBeChecked()
    await expectResults(page, [KICKFLIP])
  })

  test("going back leaves the search page instead of undoing changes", async ({
    page,
    lightnet,
  }) => {
    const ln = await lightnet("/en/")
    await page.goto(ln.resolveURL("/en/media/"))
    await expect(
      page.getByRole("heading", { level: 2, name: /^Results \(\d+\)$/ }),
    ).toBeVisible()

    await option(page, "Type", "Book").check()
    await option(page, "Type", "Audio").check()
    await page.getByRole("searchbox").fill("Sk8")
    await expect.poll(() => searchParam(page, "search")).toBe("Sk8")

    await page.goBack()
    await expect(page).toHaveURL(ln.resolveURL("/en/"))
  })

  test("keeps the search and filters when resizing between layouts", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)

    await page.getByRole("searchbox").fill("Sk8")
    await option(page, "Type", "Audio").check()
    await expectResults(page, [SKATE_SOUNDS])

    await page.setViewportSize(NARROW_VIEWPORT)

    await expect(page.getByRole("searchbox")).toHaveValue("Sk8")
    await expect(page.getByRole("button", { name: "Filters" })).toBeVisible()
    const typeChip = page.getByRole("button", {
      name: "Type: Audio",
      pressed: true,
    })
    await expect(typeChip).toBeVisible()
    await expectResults(page, [SKATE_SOUNDS])

    await typeChip.click()
    await page.setViewportSize({ width: 1280, height: 800 })

    await expect(option(page, "Type", "All types")).toBeChecked()
    await expect(page.getByRole("searchbox")).toHaveValue("Sk8")
    await expectResults(page, [FAITHFUL_FREESTYLE, SKATE_SOUNDS])
  })
})

test.describe("narrow layout", () => {
  test.use({ viewport: NARROW_VIEWPORT })

  test("opens filters in a panel and closes it with the results button", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)
    const filtersButton = page.getByRole("button", { name: "Filters" })

    await expect(filtersButton).toHaveAttribute("aria-expanded", "false")
    await expect(filterGroup(page, "Type")).toBeHidden()
    await expect(page.getByRole("searchbox")).toHaveCount(1)

    await filtersButton.click()
    await expect(filtersButton).toHaveAttribute("aria-expanded", "true")
    await expect(filterGroup(page, "Type")).toBeVisible()
    // The panel has no search input of its own.
    await expect(page.getByRole("searchbox")).toHaveCount(1)

    await option(page, "Type", "Audio").check()
    await expect(option(page, "Language", "Deutsch")).toBeDisabled()
    // Chips stay hidden while the panel shows the selection.
    await expect(page.getByRole("button", { name: "Type: Audio" })).toHaveCount(
      0,
    )

    await page.getByRole("button", { name: "Results (1)" }).click()
    await expect(filtersButton).toHaveAttribute("aria-expanded", "false")
    await expect(filterGroup(page, "Type")).toBeHidden()
    await expect(
      page.getByRole("button", { name: "Type: Audio", pressed: true }),
    ).toBeVisible()
    await expectResults(page, [SKATE_SOUNDS])
  })

  test("shows set filters as chips that remove them", async ({
    page,
    lightnet,
  }) => {
    await openSearch(
      lightnet,
      page,
      "/en/media/?language=en&category=christian-living",
    )

    const languageChip = page.getByRole("button", {
      name: "Language: English",
      pressed: true,
    })
    const categoryChip = page.getByRole("button", {
      name: "Category: Christian Living",
      pressed: true,
    })
    // Chips show the value only, the label is part of the accessible name.
    await expect(languageChip).toHaveText("English")
    await expect(categoryChip).toHaveText("Christian Living")
    await expectResults(page, [FAITHFUL_FREESTYLE, SKATE_SOUNDS])

    await languageChip.click()
    await expect(languageChip).toHaveCount(0)
    await expect(categoryChip).toBeVisible()
    await expectResults(page, [FAITHFUL_FREESTYLE, SKATE_SOUNDS])
    await expect.poll(() => searchParam(page, "language")).toBe("")

    await categoryChip.click()
    await expect(categoryChip).toHaveCount(0)
    await expectResults(page, ALL_ITEMS)
    await expect.poll(() => activeParams(page)).toEqual([])
  })

  test("Show all on no results clears the search", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page)

    await page.getByRole("searchbox").fill("zzzzzz")
    await expectNoResults(page)
    await page.getByRole("button", { name: "Show all", exact: true }).click()

    await expect(page.getByRole("searchbox")).toHaveValue("")
    await expectResults(page, ALL_ITEMS)
    await expect.poll(() => activeParams(page)).toEqual([])
  })
})

test("Search should be translated and search translated labels", async ({
  page,
  lightnet,
}) => {
  await lightnet("/de/media/")

  await expect(
    page.getByRole("heading", { level: 1, name: "Suche" }),
  ).toBeVisible()
  await expect(
    page.getByRole("heading", { level: 2, name: "Ergebnisse (3)" }),
  ).toBeVisible()
  await expect(option(page, "Kategorie", "Glaube leben")).toBeVisible()

  // Category labels are searched in the page language.
  await page.getByRole("searchbox").fill("Glaube")
  await expect(
    page.getByRole("heading", { level: 2, name: "Ergebnisse (2)" }),
  ).toBeVisible()
  await expect(resultTitles(page).filter({ hasText: KICKFLIP })).toHaveCount(0)

  // Type labels are searched in the page language too ("Buch", not "Book").
  await page.getByRole("searchbox").fill("English Buch Freestyle")
  await expect(
    page.getByRole("heading", { level: 2, name: "Ergebnisse (1)" }),
  ).toBeVisible()
  await expect(
    resultTitles(page).filter({ hasText: FAITHFUL_FREESTYLE }),
  ).toBeVisible()

  await page.getByRole("searchbox").fill("zzzzzz")
  await expect(page.getByText("Keine Ergebnisse")).toBeVisible()
  await page.getByRole("button", { name: "Alle anzeigen" }).click()
  await expect(
    page.getByRole("heading", { level: 2, name: "Ergebnisse (3)" }),
  ).toBeVisible()
})

test.describe("SearchSection", () => {
  test("shows filters behind a button even in wide viewports", async ({
    page,
    lightnet,
  }) => {
    await openSearch(lightnet, page, "/en/custom-search")

    await expect(
      page.getByRole("heading", { name: "Custom Search" }),
    ).toBeVisible()
    await expect(
      page.getByRole("heading", { level: 2, name: "Filters" }),
    ).toBeHidden()
    await expect(page.getByRole("searchbox")).toHaveCount(1)
    await expectResults(page, ALL_ITEMS)

    await page.getByRole("button", { name: "Filters" }).click()
    await option(page, "Type", "Video").check()
    await page.getByRole("button", { name: "Results (1)" }).click()

    await expect(
      page.getByRole("button", { name: "Type: Video", pressed: true }),
    ).toBeVisible()
    await expectResults(page, [KICKFLIP])
    await expect.poll(() => searchParam(page, "type")).toBe("video")
  })
})
