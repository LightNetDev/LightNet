import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"

import { afterEach, beforeEach, expect, test } from "vitest"

import { files, pathExists } from "../src/support/filesystem.js"

const rootDir = "src/content/media/images"

/** @type {string} */
let cwd

beforeEach(async () => {
  cwd = await mkdtemp(join(tmpdir(), "lightnet-filesystem-test-"))
  await mkdir(join(cwd, rootDir), { recursive: true })
})

afterEach(async () => {
  await rm(cwd, { force: true, recursive: true })
})

test("files().delete reports every path as removed when all deletions succeed", async () => {
  await createFiles("a.jpg", "b.jpg")

  const result = await files(cwd, { rootDir }).delete([
    `${rootDir}/a.jpg`,
    `${rootDir}/b.jpg`,
  ])

  expect(result).toEqual({
    removed: [`${rootDir}/a.jpg`, `${rootDir}/b.jpg`],
    failed: [],
  })
  expect(await pathExists(join(cwd, rootDir, "a.jpg"))).toBe(false)
  expect(await pathExists(join(cwd, rootDir, "b.jpg"))).toBe(false)
})

test("files().delete reports paths it could not remove as failed", async () => {
  await createFiles("a.jpg", "c.jpg")

  const result = await files(cwd, { rootDir }).delete([
    `${rootDir}/a.jpg`,
    `${rootDir}/missing.jpg`,
    `${rootDir}/c.jpg`,
  ])

  expect(result).toEqual({
    removed: [`${rootDir}/a.jpg`, `${rootDir}/c.jpg`],
    failed: [`${rootDir}/missing.jpg`],
  })
})

test("files().delete reports every path as failed when no deletion succeeds", async () => {
  const result = await files(cwd, { rootDir }).delete([
    `${rootDir}/missing.jpg`,
    "outside/root.jpg",
  ])

  expect(result).toEqual({
    removed: [],
    failed: [`${rootDir}/missing.jpg`, "outside/root.jpg"],
  })
})

/**
 * @param {...string} names
 */
async function createFiles(...names) {
  for (const name of names) {
    await writeFile(join(cwd, rootDir, name), "image")
  }
}
