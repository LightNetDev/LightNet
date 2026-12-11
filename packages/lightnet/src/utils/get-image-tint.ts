import { createHash, randomUUID } from "node:crypto"
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises"

import type { ImageMetadata } from "astro"
import sharp from "sharp"

const MAX_CACHED_TINTS = 128
const tints = new Map<string, Promise<string>>()
const TINT_CACHE_VERSION = 2

const LEVELS_PER_CHANNEL = 16
const BUCKET_COUNT = LEVELS_PER_CHANNEL ** 3
const MIN_COLORFUL_SHARE = 0.05

const toLevel = (channel: number) =>
  Math.floor((channel * LEVELS_PER_CHANNEL) / 256)

const toBucket = (r: number, g: number, b: number) =>
  (toLevel(r) * LEVELS_PER_CHANNEL + toLevel(g)) * LEVELS_PER_CHANNEL +
  toLevel(b)

const MIN_TINT_CHANNEL = 170
const TINT_IMAGE_SHARE = 0.32
const lighten = (channel: number) =>
  Math.round(MIN_TINT_CHANNEL + channel * TINT_IMAGE_SHARE)

function getChromaticColor(pixels: Buffer): number[] | undefined {
  const weights = new Float64Array(BUCKET_COUNT)
  const reds = new Float64Array(BUCKET_COUNT)
  const greens = new Float64Array(BUCKET_COUNT)
  const blues = new Float64Array(BUCKET_COUNT)
  let visibleWeight = 0
  let colorfulWeight = 0
  let largestBucket = 0

  for (let offset = 0; offset < pixels.length; offset += 4) {
    const r = pixels[offset]
    const g = pixels[offset + 1]
    const b = pixels[offset + 2]
    const weight = pixels[offset + 3] / 255
    visibleWeight += weight

    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    if (
      weight === 0 ||
      max < 64 ||
      min > 230 ||
      max - min < 40 ||
      (max - min) / max < 0.15
    ) {
      continue
    }

    const bucket = toBucket(r, g, b)
    weights[bucket] += weight
    reds[bucket] += r * weight
    greens[bucket] += g * weight
    blues[bucket] += b * weight
    colorfulWeight += weight
    if (weights[bucket] > weights[largestBucket]) {
      largestBucket = bucket
    }
  }

  if (
    colorfulWeight === 0 ||
    colorfulWeight < visibleWeight * MIN_COLORFUL_SHARE
  ) {
    return undefined
  }
  return [reds[largestBucket], greens[largestBucket], blues[largestBucket]].map(
    (sum) => sum / weights[largestBucket],
  )
}

export async function getImageTint(
  image: Buffer | ImageMetadata,
  cacheDir?: URL,
): Promise<string> {
  if (!Buffer.isBuffer(image)) {
    // Read the original asset; optimized image URLs may not exist during prerendering.
    const imagePath: unknown = Reflect.get(image, "fsPath")
    if (typeof imagePath !== "string") {
      throw new Error(`Cannot resolve image "${image.src}"`)
    }
    image = await readFile(imagePath)
  }

  const key = createHash("sha256")
    .update(
      JSON.stringify({
        version: TINT_CACHE_VERSION,
        dependencies: sharp.versions,
      }),
    )
    .update(image)
    .digest("hex")
  const directory = cacheDir && new URL("lightnet/image-tints/", cacheDir)
  const tintPath = directory && new URL(`${key}.txt`, directory)
  const memoryKey = `${cacheDir?.href ?? ""}:${key}`
  const cached = tints.get(memoryKey)
  if (cached) {
    return cached
  }

  const tint = (async () => {
    if (tintPath) {
      try {
        const value = await readFile(tintPath, "utf8")
        const channels = /^rgb\((\d+),(\d+),(\d+)\)$/.exec(value)
        if (
          channels &&
          channels.slice(1).every((channel) => Number(channel) <= 255)
        ) {
          return value
        }
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
          console.warn("[lightnet] Cannot read image tint cache:", error)
        }
      }
    }
    const decoded = await sharp(image)
      .autoOrient()
      .resize(432, 502, { fit: "inside" })
      .toColourspace("srgb")
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true })
    let color = getChromaticColor(decoded.data)
    if (!color) {
      // Materialize flattening before stats(), which reads input pixels directly.
      const opaque = await sharp(decoded.data, { raw: decoded.info })
        .flatten({ background: "#fafafa" })
        .raw()
        .toBuffer({ resolveWithObject: true })
      const { dominant } = await sharp(opaque.data, {
        raw: opaque.info,
      }).stats()
      color = [dominant.r, dominant.g, dominant.b]
    }
    const value = `rgb(${color.map(lighten).join(",")})`
    if (directory && tintPath) {
      const temporaryPath = new URL(`${key}.${randomUUID()}.tmp`, directory)
      try {
        await mkdir(directory, { recursive: true })
        await writeFile(temporaryPath, value, { flag: "wx" })
        await rename(temporaryPath, tintPath)
      } catch (error) {
        console.warn("[lightnet] Cannot write image tint cache:", error)
      } finally {
        await rm(temporaryPath, { force: true }).catch(() => undefined)
      }
    }
    return value
  })()
  if (tints.size >= MAX_CACHED_TINTS) {
    tints.delete(tints.keys().next().value!)
  }
  tints.set(memoryKey, tint)
  void tint.catch(() => {
    if (tints.get(memoryKey) === tint) {
      tints.delete(memoryKey)
    }
  })
  return tint
}
