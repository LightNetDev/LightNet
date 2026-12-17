import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

import type { ImageMetadata } from "astro"
import sharp from "sharp"
import colors from "tailwindcss/colors"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import { getImageTint } from "../../src/utils/get-image-tint"

const highlightSectionTextColor = colors.gray[900]

let cacheDir: URL
const cover = Buffer.from(
  '<svg width="20" height="20"><rect width="100%" height="100%" fill="red"/></svg>',
)

beforeEach(async () => {
  cacheDir = pathToFileURL(
    (await mkdtemp(join(tmpdir(), "lightnet-image-tint-"))) + "/",
  )
})

afterEach(async () => {
  vi.restoreAllMocks()
  await rm(cacheDir, { recursive: true, force: true })
})

async function reload() {
  vi.resetModules()
  return (await import("../../src/utils/get-image-tint")).getImageTint
}

async function tintChannels(svg: string) {
  const tint = await getImageTint(Buffer.from(svg))
  return tint.match(/\d+/g)!.map(Number)
}

test("Reads imported image metadata and shares its tint cache with buffers", async () => {
  const path = new URL("image.svg", cacheDir)
  await writeFile(path, cover)
  const image: ImageMetadata = {
    src: "/_astro/image.svg",
    width: 20,
    height: 20,
    format: "svg",
  }
  Object.defineProperty(image, "fsPath", { value: fileURLToPath(path) })
  const extraction = vi.spyOn(sharp.prototype, "autoOrient")

  expect(await getImageTint(image, cacheDir)).toBe(
    await getImageTint(cover, cacheDir),
  )
  expect(extraction).toHaveBeenCalledTimes(1)

  await writeFile(path, cover.toString().replace("red", "blue"))
  expect(await getImageTint(image, cacheDir)).not.toBe(
    await getImageTint(cover, cacheDir),
  )
  expect(extraction).toHaveBeenCalledTimes(2)
})

test("Rejects image metadata without an original file path", async () => {
  await expect(
    getImageTint({ src: "/image.svg", width: 20, height: 20, format: "svg" }),
  ).rejects.toThrow('Cannot resolve image "/image.svg"')
})

test.each([
  "#000000",
  "#ff0000",
  "#00ff00",
  "#0000ff",
  "#ffff00",
  "#ff00ff",
  "#00ffff",
  "#ffffff",
  "#888888",
])("Keeps dark text readable on a tint extracted from %s", async (color) => {
  const background = await tintChannels(
    `<svg width="20" height="20"><rect width="100%" height="100%" fill="${color}"/></svg>`,
  )
  const luminance = (channels: number[]) =>
    channels.reduce((sum, channel, index) => {
      const value = channel / 255
      const linear =
        value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
      return sum + linear * [0.2126, 0.7152, 0.0722][index]
    }, 0)

  const text = highlightSectionTextColor
    .match(/[0-9a-f]{2}/g)!
    .map((hex) => parseInt(hex, 16))
  const contrast = (luminance(background) + 0.05) / (luminance(text) + 0.05)
  expect(contrast).toBeGreaterThanOrEqual(7)
})

test.each(["#222", "#888", "#eee", "#304850"])(
  "Prefers a substantial colorful region over a dominant neutral background: %s",
  async (background) => {
    const [r, g, b] = await tintChannels(
      `<svg width="100" height="100">
        <rect width="100" height="100" fill="${background}"/>
        <rect width="20" height="100" fill="#2080e0"/>
        <rect width="10" height="100" x="20" fill="red"/>
      </svg>`,
    )
    expect(b).toBeGreaterThan(r + 40)
    expect(g).toBeGreaterThan(r)
  },
)

test("Keeps monochrome images neutral", async () => {
  const [r, g, b] = await tintChannels(
    '<svg width="100" height="100"><rect width="100" height="100" fill="#888"/></svg>',
  )
  expect(r).toBe(g)
  expect(g).toBe(b)
})

test("Does not let a tiny colorful accent dominate a neutral image", async () => {
  const [r, g, b] = await tintChannels(
    `<svg width="100" height="100">
      <rect width="100" height="100" fill="#888"/>
      <rect width="2" height="100" fill="red"/>
    </svg>`,
  )
  expect(r).toBe(g)
  expect(g).toBe(b)
})

test("Weights colors by opacity and ignores hidden RGB values", async () => {
  const size = 100
  const channels = 4
  const rowBytes = size * channels
  const opaqueBlueRows = 10
  const nearlyTransparentRedRows = 40
  const pixels = Buffer.alloc(size * rowBytes)
  for (let offset = 0; offset < pixels.length; offset += channels) {
    const row = Math.floor(offset / rowBytes)
    const blue = row < opaqueBlueRows
    const nearlyTransparent = row < opaqueBlueRows + nearlyTransparentRedRows
    pixels[offset] = blue ? 0 : 255
    pixels[offset + 2] = blue ? 255 : 0
    pixels[offset + 3] = blue ? 255 : nearlyTransparent ? 1 : 0
  }
  const image = await sharp(pixels, {
    raw: { width: size, height: size, channels },
  })
    .png()
    .toBuffer()
  const tint = await getImageTint(image)
  const [r, , b] = tint.match(/\d+/g)!.map(Number)
  expect(b).toBeGreaterThan(r + 40)
})

test("Uses a light neutral fallback for fully transparent artwork", async () => {
  const [r, g, b] = await tintChannels(
    '<svg width="100" height="100"><rect width="100" height="100" fill="red" fill-opacity="0"/></svg>',
  )
  expect(r).toBe(g)
  expect(g).toBe(b)
  expect(r).toBeGreaterThan(240)
})

test("Reuses the color from disk after the module is reloaded", async () => {
  const extraction = vi.spyOn(sharp.prototype, "autoOrient")
  const tint = await getImageTint(cover, cacheDir)
  expect(extraction).toHaveBeenCalledTimes(1)

  const reloaded = await reload()
  expect(await reloaded(cover, cacheDir)).toBe(tint)
  expect(extraction).toHaveBeenCalledTimes(1)

  const directory = new URL("lightnet/image-tints/", cacheDir)
  const files = await readdir(directory)
  expect(files).toHaveLength(1)
  expect(files[0]).toMatch(/^[a-f0-9]{64}\.txt$/)
  expect(await readFile(new URL(files[0], directory), "utf8")).toBe(tint)
})

test("Calculates a new color when the image contents change", async () => {
  const red = await getImageTint(cover, cacheDir)
  const blue = await getImageTint(
    Buffer.from(cover.toString().replace("red", "blue")),
    cacheDir,
  )
  expect(blue).not.toBe(red)
  expect(
    await readdir(new URL("lightnet/image-tints/", cacheDir)),
  ).toHaveLength(2)
})

test.each(["invalid", "rgb(999,0,0)"])(
  "Recalculates and replaces a corrupt cached color: %s",
  async (invalid) => {
    const tint = await getImageTint(cover, cacheDir)
    const directory = new URL("lightnet/image-tints/", cacheDir)
    const [file] = await readdir(directory)
    const path = new URL(file, directory)
    await writeFile(path, invalid)

    const reloaded = await reload()
    const extraction = vi.spyOn(sharp.prototype, "autoOrient")
    expect(await reloaded(cover, cacheDir)).toBe(tint)
    expect(extraction).toHaveBeenCalledTimes(1)
    expect(await readFile(path, "utf8")).toBe(tint)
  },
)

test("Still calculates a color when the cache is inaccessible", async () => {
  await writeFile(new URL("lightnet", cacheDir), "not a directory")
  const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined)
  expect(await getImageTint(cover, cacheDir)).toMatch(/^rgb\(/)
  expect(warn).toHaveBeenCalledWith(
    expect.stringContaining("Cannot read image tint cache"),
    expect.objectContaining({ code: "ENOTDIR" }),
  )
})

test("Shares color extraction between concurrent requests", async () => {
  const extraction = vi.spyOn(sharp.prototype, "autoOrient")
  const colors = await Promise.all(
    Array.from({ length: 5 }, () => getImageTint(cover, cacheDir)),
  )
  expect(new Set(colors).size).toBe(1)
  expect(extraction).toHaveBeenCalledTimes(1)
  expect(
    await readdir(new URL("lightnet/image-tints/", cacheDir)),
  ).toHaveLength(1)
})
