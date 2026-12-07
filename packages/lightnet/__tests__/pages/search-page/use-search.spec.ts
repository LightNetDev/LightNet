import { expect, test } from "vitest"

import type { SearchItem } from "../../../src/pages/search-page/api/search-response"
import { createTextSearch } from "../../../src/pages/search-page/hooks/use-search"

const item = (id: string, title: string, authors: string[]): SearchItem => ({
  id,
  title,
  authors,
  type: "book",
  language: "en",
  categories: ["devotionals"],
  image: { src: "", width: 1, height: 1 },
})

const items = [
  item("gospel-of-john", "The Gospel of John", ["Smith"]),
  item("john-and-the-gospel", "John and the Gospel", ["Miller"]),
  item("gospel-songs", "Gospel songs", ["John Smith"]),
  item("prayer", "Prayer", ["Jones"]),
]

const search = createTextSearch(items, {
  categories: { devotionals: { labelText: "Devotionals" } },
  mediaTypes: { book: { labelText: "Book" } },
  languages: { en: { labelText: "English" } },
})
const ids = (query: string) => search(query).map(({ id }) => id)

test("Returns all items for an empty search", () => {
  expect(ids("")).toEqual(items.map(({ id }) => id))
  expect(ids("   ")).toEqual(items.map(({ id }) => id))
})

test("Matches words across different fields", () => {
  expect(ids("Miller Gospel")).toEqual(["john-and-the-gospel"])
})

test("Requires every word to match", () => {
  expect(ids("Prayer Gospel")).toEqual([])
})

test("Matches translated labels together with other fields", () => {
  expect(ids("Devotionals Prayer")).toEqual(["prayer"])
})

test("Matches a quoted phrase within one field", () => {
  expect(ids('"Gospel of John"')).toEqual(["gospel-of-john"])
  expect(ids('"John Smith"')).toEqual(["gospel-songs"])
})

test("Combines a quoted phrase with other words", () => {
  expect(ids('"Gospel of John" Smith')).toEqual(["gospel-of-john"])
})

test("Treats an unclosed quote like plain words", () => {
  expect(ids('"Miller Gospel')).toEqual(["john-and-the-gospel"])
})
