import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"

import { afterEach, beforeEach, expect, test, vi } from "vitest"

import { createR2FileStorage } from "../src/support/r2.js"

const rclone = vi.hoisted(() => ({
  /** @type {(args: string[]) => void} */
  run: () => {},
}))

vi.mock("node:child_process", () => ({
  execFile: (
    /** @type {string} */ _command,
    /** @type {string[]} */ args,
    /** @type {unknown} */ _options,
    /** @type {(error: Error|null, result?: {stdout: string, stderr: string}) => void} */ callback,
  ) => {
    try {
      rclone.run(args)
      callback(null, { stdout: "", stderr: "" })
    } catch (error) {
      callback(/** @type {Error} */ (error))
    }
  },
}))

/** @type {string} */
let cwd

beforeEach(async () => {
  cwd = await mkdtemp(join(tmpdir(), "lightnet-r2-storage-test-"))
  await writeFile(
    join(cwd, "lightnet-cli.json"),
    JSON.stringify({
      r2: {
        publicUrl: "https://files.example.com",
        accountId: "account",
        accessKeyId: "key",
        bucket: "bucket",
      },
    }),
  )
  vi.stubEnv("LIGHTNET_R2_SECRET_ACCESS_KEY", "secret")
})

afterEach(async () => {
  vi.unstubAllEnvs()
  rclone.run = () => {}
  await rm(cwd, { force: true, recursive: true })
})

test("R2 delete reports every path as removed when the batch deletion succeeds", async () => {
  const result = await createStorage().delete(["a.mp3", "b.mp3"])

  expect(result).toEqual({ removed: ["a.mp3", "b.mp3"], failed: [] })
})

test("R2 delete falls back to single deletions and reports the ones that fail", async () => {
  rclone.run = (args) => {
    if (args[0] === "delete" || args[1] === ":s3:bucket/b.mp3") {
      throw new Error("rclone failed")
    }
  }

  const result = await createStorage().delete(["a.mp3", "b.mp3", "c.mp3"])

  expect(result).toEqual({ removed: ["a.mp3", "c.mp3"], failed: ["b.mp3"] })
})

test("R2 delete reports every path as failed when no deletion succeeds", async () => {
  rclone.run = () => {
    throw new Error("rclone failed")
  }

  const result = await createStorage().delete(["a.mp3", "line\nbreak.mp3"])

  expect(result).toEqual({ removed: [], failed: ["a.mp3", "line\nbreak.mp3"] })
})

function createStorage() {
  return createR2FileStorage({
    cwd,
    interactive: false,
    promptConfirm: async () => false,
    promptText: async () => "",
  })
}
