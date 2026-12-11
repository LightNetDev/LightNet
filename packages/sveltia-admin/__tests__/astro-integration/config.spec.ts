import { authBasePath } from "@lightnet/sveltia-github-auth/base-path.ts"
import { afterEach, describe, expect, test, vi } from "vitest"

import type { SveltiaAdminConfig } from "../../src/astro-integration/config"
import { adminConfigSchema } from "../../src/astro-integration/config"

describe("adminConfigSchema", () => {
  test.each(["", "/", "///", "  ", " / ", "/ /"])(
    "Should reject an empty normalized admin path: %j",
    (path) => {
      const result = adminConfigSchema.safeParse({ path })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues).toEqual(
          expect.arrayContaining([
            expect.objectContaining({
              path: ["path"],
              message: "Admin path must not be empty",
            }),
          ]),
        )
      }
    },
  )

  test("Should apply top-level defaults", () => {
    const config = adminConfigSchema.parse({})

    expect(config).toEqual({
      experimental: {
        useLanguagesCollection: false,
        hideCategoriesCollection: false,
        hideMediaCollectionsCollection: false,
        hideMediaTypesCollection: false,
        hideAuthorsField: false,
        hideCategoriesField: false,
        showContentLabelField: true,
        showDateCreatedField: true,
        showCommonIdField: true,
        showSlugField: true,
      },
      path: "admin",
      maxFileSize: 25,
      siteRootInRepo: "",
    })
  })

  test("Should apply the same experimental defaults whether experimental is omitted, empty, or partially set", () => {
    const omitted = adminConfigSchema.parse({}).experimental
    const empty = adminConfigSchema.parse({ experimental: {} }).experimental
    const partial = adminConfigSchema.parse({
      experimental: { hideAuthorsField: true, showSlugField: false },
    }).experimental

    expect(empty).toEqual(omitted)
    expect(partial).toEqual({
      ...omitted,
      hideAuthorsField: true,
      showSlugField: false,
    })
  })

  test("Should keep gitlab backend fields in schema shape", () => {
    const config = adminConfigSchema.parse({
      backend: {
        name: "gitlab",
        repo: "lightnet/community",
        appId: "lightnet-app",
      },
    })

    expect(config.backend).toMatchObject({
      name: "gitlab",
      repo: "lightnet/community",
      appId: "lightnet-app",
      branch: "main",
      authType: "pkce",
    })
  })

  test("Should keep github backend fields in schema shape", () => {
    const config = adminConfigSchema.parse({
      backend: {
        name: "github",
        repo: "lightnet/community",
        baseUrl: "https://ghe.example.com",
      },
    })

    expect(config.backend).toMatchObject({
      name: "github",
      repo: "lightnet/community",
      baseUrl: "https://ghe.example.com",
      branch: "main",
    })
  })

  test("Should allow the test-repo backend", () => {
    const config = adminConfigSchema.parse({
      backend: {
        name: "test-repo",
      },
    })

    expect(config.backend).toEqual({
      name: "test-repo",
    })
  })

  test.each([
    ["admin", "admin"],
    ["/admin/", "admin"],
    ["  admin  ", "admin"],
    ["  ///admin///  ", "admin"],
    [" /tools/content/ ", "tools/content"],
  ])("Should normalize valid admin path %j to %j", (path, expected) => {
    expect(adminConfigSchema.parse({ path }).path).toBe(expected)
  })
})

describe("getConfig", () => {
  afterEach(() => {
    vi.resetModules()
  })

  async function loadConfigWithBackend(
    backend:
      | {
          name: "gitlab"
          repo: string
          appId?: string
          branch?: string
          authType?: "pkce"
        }
      | {
          name: "github"
          repo: string
          baseUrl?: string
          branch?: string
        }
      | { name: "test-repo" },
    fileStorage?: NonNullable<
      SveltiaAdminConfig["experimental"]
    >["fileStorage"],
    site: string | null = "https://lightnet.community",
  ) {
    vi.doMock("astro:config/server", () => ({ site: site ?? undefined }))
    vi.doMock("virtual:lightnet/sveltiaAdminConfig", () => ({
      default: adminConfigSchema.parse({
        backend,
        experimental: { fileStorage },
      }),
    }))
    vi.doMock("virtual:lightnet/config", () => ({
      default: {
        defaultLocale: "en",
        locales: ["en"],
        languages: [
          {
            code: "en",
            label: {
              en: "English",
            },
          },
        ],
      },
    }))

    const { createConfig } = await import("../../src/sveltia.config")

    return createConfig()
  }

  test("Should transform gitlab backend camelCase fields to snake_case", async () => {
    const config = await loadConfigWithBackend({
      name: "gitlab",
      repo: "lightnet/community",
      appId: "lightnet-app",
    })

    expect(config.backend).toMatchObject({
      name: "gitlab",
      repo: "lightnet/community",
      appId: "lightnet-app",
      app_id: "lightnet-app",
      branch: "main",
      authType: "pkce",
      auth_type: "pkce",
    })
  })

  test("Should transform github backend camelCase fields to snake_case", async () => {
    const config = await loadConfigWithBackend({
      name: "github",
      repo: "lightnet/community",
      baseUrl: "https://ghe.example.com",
    })

    expect(config.backend).toMatchObject({
      name: "github",
      repo: "lightnet/community",
      baseUrl: "https://ghe.example.com",
      base_url: "https://ghe.example.com",
      branch: "main",
    })
  })

  test.each([
    ["https://lightnet.community", "https://lightnet.community/_auth"],
    ["https://lightnet.community/", "https://lightnet.community/_auth"],
    ["https://example.org/library/", "https://example.org/_auth"],
  ])(
    "Should default the github base_url for site %s to %s",
    async (site, baseUrl) => {
      const config = await loadConfigWithBackend(
        { name: "github", repo: "lightnet/community" },
        undefined,
        site,
      )

      expect(config.backend).toMatchObject({ base_url: baseUrl })
    },
  )

  test("Should default the github base_url to the site worker's base path", async () => {
    const config = await loadConfigWithBackend({
      name: "github",
      repo: "lightnet/community",
    })

    expect(config.backend).toMatchObject({
      base_url: `https://lightnet.community${authBasePath}`,
    })
  })

  test("Should not default the github base_url without a site", async () => {
    const config = await loadConfigWithBackend(
      { name: "github", repo: "lightnet/community" },
      undefined,
      null,
    )

    expect(config.backend).toMatchObject({ base_url: undefined })
  })

  test("Should expose GitHub-backed local uploads from public/files as /files URLs", async () => {
    const config = await loadConfigWithBackend({
      name: "github",
      repo: "lightnet/community",
    })
    const media = config.collections?.find(
      (collection) => collection.name === "media",
    )

    expect(media).toMatchObject({
      fields: expect.arrayContaining([
        expect.objectContaining({
          name: "content",
          types: expect.arrayContaining([
            expect.objectContaining({
              name: "upload",
              fields: expect.arrayContaining([
                expect.objectContaining({
                  name: "url",
                  media_folder: "/public/files",
                  public_folder: "/files",
                }),
              ]),
            }),
          ]),
        }),
      ]),
    })
  })

  test.each(["https://pub-example.r2.dev", "https://media.example.com"])(
    "Should use the R2 public URL %s for uploaded files",
    async (publicUrl) => {
      const config = await loadConfigWithBackend(
        { name: "github", repo: "lightnet/community" },
        {
          name: "cloudflare-r2",
          accessKeyId: "test-access-key",
          accountId: "test-account",
          bucket: "media",
          publicUrl,
          prefix: "uploads/",
        },
      )
      const media = config.collections?.find(
        (collection) => collection.name === "media",
      )

      expect(media).toMatchObject({
        fields: expect.arrayContaining([
          expect.objectContaining({
            name: "content",
            types: expect.arrayContaining([
              expect.objectContaining({
                name: "upload",
                fields: expect.arrayContaining([
                  expect.objectContaining({
                    name: "url",
                    media_libraries: {
                      default: false,
                      cloudflare_r2: expect.objectContaining({
                        public_url: publicUrl,
                        prefix: "uploads/",
                      }),
                    },
                  }),
                ]),
              }),
            ]),
          }),
        ]),
      })
    },
  )
})
