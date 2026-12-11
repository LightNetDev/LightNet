import type { AstroIntegration } from "astro"
import { expect, test, vi } from "vitest"

import { lightnet } from "../../src/astro-integration/integration"

const requiredLightnetConfig = {
  title: { en: "LightNet", de: "LightNet" },
  languages: [
    {
      code: "en",
      label: { en: "English" },
      isDefaultSiteLanguage: true,
    },
    {
      code: "de",
      label: { en: "German" },
      isSiteLanguage: true,
    },
  ],
}

const runSetup = ({
  lightnetConfig = {},
  astroSite,
  integrations = [],
  publicDir = new URL("file:///tmp/lightnet/public/"),
}: {
  lightnetConfig?: Record<string, unknown>
  astroSite?: string | URL
  integrations?: AstroIntegration[]
  publicDir?: URL
}) => {
  const integration = lightnet({
    ...requiredLightnetConfig,
    ...lightnetConfig,
  })
  const setupHook = integration.hooks["astro:config:setup"]!
  const updateConfig = vi.fn()
  const injectRoute = vi.fn()

  setupHook({
    injectRoute,
    config: {
      integrations,
      root: new URL("file:///tmp/lightnet"),
      srcDir: new URL("file:///tmp/lightnet/src"),
      publicDir,
      site: astroSite,
    } as never,
    updateConfig,
    logger: {
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
      debug: vi.fn(),
    } as never,
    addMiddleware: vi.fn(),
  } as never)

  return { updateConfig, injectRoute }
}

const getThrownError = (run: () => void) => {
  try {
    run()
  } catch (error) {
    return error as Error & { hint?: string }
  }
  throw new Error("Expected function to throw")
}

test("Should use lightnet.site and not inject Astro i18n config", () => {
  const { updateConfig } = runSetup({
    astroSite: "https://lightnet.community",
  })

  expect(updateConfig).toHaveBeenCalledWith({
    integrations: expect.arrayContaining([
      expect.objectContaining({ name: "@lightnet/tailwind" }),
      expect.objectContaining({ name: "@astrojs/react" }),
    ]),
    vite: {
      plugins: expect.any(Array),
    },
  })
  expect(updateConfig.mock.calls[0][0]).not.toHaveProperty("site")
  expect(updateConfig.mock.calls[0][0]).not.toHaveProperty("i18n")
})

test("Should use Astro site when lightnet.site is not set", () => {
  const { updateConfig } = runSetup({
    astroSite: "https://lightnet.community",
  })

  expect(updateConfig).toHaveBeenCalledWith({
    integrations: expect.arrayContaining([
      expect.objectContaining({ name: "@lightnet/tailwind" }),
      expect.objectContaining({ name: "@astrojs/react" }),
    ]),
    vite: {
      plugins: expect.any(Array),
    },
  })
  expect(updateConfig.mock.calls[0][0]).not.toHaveProperty("site")
})

test("Should fail schema validation when no site is set", () => {
  const error = getThrownError(() => runSetup({}))

  expect(error).toMatchObject({
    message: "Invalid LightNet configuration",
    hint: expect.stringContaining("Set `site` in your Astro config"),
  })
})

test("Should automatically register the sitemap integration", () => {
  const { updateConfig } = runSetup({ astroSite: "https://lightnet.community" })

  expect(updateConfig.mock.calls[0][0].integrations).toContainEqual(
    expect.objectContaining({ name: "@astrojs/sitemap" }),
  )
})

test("Should preserve a user-provided sitemap integration", () => {
  const { updateConfig } = runSetup({
    astroSite: "https://lightnet.community",
    integrations: [{ name: "@astrojs/sitemap", hooks: {} }],
  })

  expect(updateConfig.mock.calls[0][0].integrations).not.toContainEqual(
    expect.objectContaining({ name: "@astrojs/sitemap" }),
  )
})
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { pathToFileURL } from "node:url"

test("Should inject a prerendered robots.txt endpoint", () => {
  const { injectRoute } = runSetup({ astroSite: "https://example.com" })

  expect(injectRoute).toHaveBeenCalledWith({
    pattern: "/robots.txt",
    entrypoint: "lightnet/api/robots.ts",
    prerender: true,
  })
})

test("Should inject prerendered localized Open Graph images", () => {
  const { injectRoute } = runSetup({ astroSite: "https://example.com" })
  expect(injectRoute).toHaveBeenCalledWith({
    pattern: "/[locale]/media/[mediaId]/open-graph.png",
    entrypoint: "lightnet/pages/detail-page/api/open-graph.ts",
    prerender: true,
  })
})

test("Should skip Open Graph image generation when disabled", () => {
  const { injectRoute } = runSetup({
    astroSite: "https://example.com",
    lightnetConfig: { disableOpenGraphImages: true },
  })

  expect(injectRoute).not.toHaveBeenCalledWith(
    expect.objectContaining({
      pattern: "/[locale]/media/[mediaId]/open-graph.png",
    }),
  )
  expect(injectRoute).toHaveBeenCalledWith(
    expect.objectContaining({ pattern: "/[locale]/media/[mediaId]" }),
  )
})

test("Should skip robots.txt when search indexing is disabled", () => {
  const { injectRoute } = runSetup({
    astroSite: "https://example.com",
    lightnetConfig: { disallowSearchIndexing: true },
  })

  expect(injectRoute).not.toHaveBeenCalledWith(
    expect.objectContaining({ pattern: "/robots.txt" }),
  )
})

test.each(["public", "custom-assets"])(
  "Should preserve robots.txt in %s and skip injection",
  async (directory) => {
    const root = await mkdtemp(join(tmpdir(), "lightnet-robots-"))
    const publicDir = pathToFileURL(`${join(root, directory)}/`)
    const robots = new URL("robots.txt", publicDir)
    const content = "User-agent: *\nDisallow: /private/\n"

    try {
      await mkdir(publicDir)
      await writeFile(robots, content)
      const { injectRoute } = runSetup({
        astroSite: "https://example.com",
        publicDir,
      })

      expect(injectRoute).not.toHaveBeenCalledWith(
        expect.objectContaining({ pattern: "/robots.txt" }),
      )
      expect(await readFile(robots, "utf8")).toBe(content)
    } finally {
      await rm(root, { recursive: true, force: true })
    }
  },
)

async function buildSitemap(adminPath = "admin") {
  const { updateConfig } = runSetup({
    astroSite: "https://lightnet.community",
    integrations: [
      {
        name: "admin-ui",
        hooks: {
          "lightnet:sitemap:setup": ({ excludeRoute }) =>
            excludeRoute(adminPath),
        },
      },
    ],
    lightnetConfig: {
      languages: [
        ...requiredLightnetConfig.languages,
        { code: "ar", label: { en: "Arabic" } },
      ],
    },
  })
  const integrations = updateConfig.mock.calls[0][0]
    .integrations as AstroIntegration[]
  const sitemap = integrations.find(
    (integration: AstroIntegration) => integration.name === "@astrojs/sitemap",
  ) as AstroIntegration
  const output = await mkdtemp(join(tmpdir(), "lightnet-sitemap-"))
  const logger = { info: vi.fn(), warn: vi.fn(), error: vi.fn() }

  try {
    await sitemap.hooks["astro:config:done"]!({
      config: {
        site: "https://lightnet.community",
        base: "/",
        trailingSlash: "always",
        build: { format: "directory" },
      },
    } as never)
    for (const integration of integrations) {
      await integration.hooks["astro:routes:resolved"]?.({
        routes: [
          {
            pattern: `/${adminPath}`,
            patternRegex: new RegExp(`^/${adminPath}/?$`),
            type: "page",
            pathname: `/${adminPath}`,
            generate: () => `/${adminPath}`,
          },
        ],
      } as never)
    }
    await sitemap.hooks["astro:build:done"]!({
      dir: pathToFileURL(`${output}/`),
      pages: [
        { pathname: "en/media/" },
        { pathname: "de/media/" },
        { pathname: "en/media/example/" },
        { pathname: "de/media/example/" },
        { pathname: "404/" },
        { pathname: adminPath },
        { pathname: `${adminPath}/` },
        { pathname: `${adminPath}-guide/` },
      ],
      logger,
    } as never)

    return {
      index: await readFile(join(output, "sitemap-index.xml"), "utf8"),
      xml: await readFile(join(output, "sitemap-0.xml"), "utf8"),
      logger,
    }
  } finally {
    await rm(output, { recursive: true, force: true })
  }
}

test("Should generate a sitemap index without warnings", async () => {
  const { index, logger } = await buildSitemap()
  expect(index).toContain("https://lightnet.community/sitemap-0.xml")
  expect(logger.warn).not.toHaveBeenCalled()
  expect(logger.error).not.toHaveBeenCalled()
})

test("Should list site language alternates in the sitemap", async () => {
  const { xml } = await buildSitemap()
  expect(xml).toContain(
    'hreflang="de" href="https://lightnet.community/de/media/"',
  )
  expect(xml).toContain(
    'hreflang="en" href="https://lightnet.community/en/media/"',
  )
  expect(xml).not.toContain('hreflang="ar"')
})

test("Should list details pages only in the default locale, their canonical URL", async () => {
  const { xml } = await buildSitemap()
  expect(xml).toContain(
    "<loc>https://lightnet.community/en/media/example/</loc>",
  )
  expect(xml).not.toContain("/de/media/example/")
  expect(xml).not.toMatch(
    /hreflang="[^"]+" href="https:\/\/lightnet\.community\/en\/media\/example\/"/,
  )
})

test("Should exclude the 404 page from the sitemap", async () => {
  const { xml } = await buildSitemap()
  expect(xml).not.toContain("404")
})

test.each(["admin", "internal/content-manager"])(
  "Should exclude the admin page at %s from the sitemap",
  async (adminPath) => {
    const { xml } = await buildSitemap(adminPath)
    expect(xml).not.toContain(
      `<loc>https://lightnet.community/${adminPath}</loc>`,
    )
    expect(xml).not.toContain(
      `<loc>https://lightnet.community/${adminPath}/</loc>`,
    )
    expect(xml).toContain(
      `<loc>https://lightnet.community/${adminPath}-guide/</loc>`,
    )
  },
)
