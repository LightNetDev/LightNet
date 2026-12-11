import type { Backend, CmsConfig } from "@sveltia/cms"
import { site } from "astro:config/server"
import adminConfig from "virtual:lightnet/sveltiaAdminConfig"

import lightnetLogo from "./assets/lightnet-logo.svg?url"
import { categoriesCollection } from "./collections/categories"
import { defineLanguagesCollection } from "./collections/languages"
import { mediaCollectionCollection } from "./collections/media-collections"
import { mediaItemCollection } from "./collections/media-items"
import { mediaTypeCollection } from "./collections/media-types"
import { isDefined } from "./utils/is-defined"

export function createConfig(
  siteUrl = process.env.LIGHTNET_DEV_SITE_URL ?? site,
): CmsConfig {
  return {
    backend: getBackend(),
    media_folder: "src/assets",
    public_folder: "/src/assets",
    app_title: "LightNet Admin",
    logo: {
      src: lightnetLogo,
    },
    media_libraries: {
      stock_assets: {
        providers: [],
      },
      all: {
        slugify_filename: true,
      },
      default: {
        config: {
          // Every File/Image field sets its own `media_folder`. Other folders, like the
          // site's own assets in `src/assets`, would let users pick files LightNet can't use.
          folders: ["field"],
          max_file_size: adminConfig.maxFileSize * 1_000_000,
          transformations: {
            jpeg: optimizedImage,
            png: optimizedImage,
            webp: optimizedImage,
            svg: {
              optimize: true,
            },
          },
        },
      },
    },
    editor: { preview: false },
    site_url: siteUrl,
    output: {
      omit_empty_optional_fields: true,
    },
    slug: {
      clean_accents: true,
      encoding: "ascii",
      maxlength: 60,
    },
    collections: [
      mediaItemCollection,
      { divider: true },
      categoriesCollection,
      mediaCollectionCollection,
      mediaTypeCollection,
    ],
    singletons: [defineLanguagesCollection()].filter(isDefined),
  }
}

const optimizedImage = {
  format: "webp",
  quality: 85,
  width: 1024,
  height: 1024,
} as const

function getBackend(): Backend {
  const { backend } = adminConfig
  const commonConfig = {
    root_dir: adminConfig.siteRootInRepo || undefined,
  }

  if (!backend) {
    return {
      ...commonConfig,
      name: "github",
      repo: createLocalRepoPath(),
    }
  }

  if (backend.name === "github") {
    return {
      ...commonConfig,
      ...backend,
      base_url: backend.baseUrl ?? getDefaultAuthBaseUrl(),
    }
  }

  if (backend.name === "gitlab") {
    return {
      ...commonConfig,
      ...backend,
      app_id: backend.appId,
      auth_type: backend.authType,
    }
  }
  return { ...commonConfig, ...backend }
}

/**
 * Sites that run `@lightnet/sveltia-github-auth` in their own Worker serve the
 * authentication routes under `/_auth` at the root of the site's origin.
 */
function getDefaultAuthBaseUrl() {
  return site ? `${new URL(site).origin}/_auth` : undefined
}

// Sveltia CMS uses repo as unique site identifier for IndexedDB
// https://github.com/sveltia/sveltia-cms/issues/630
// Also it expects repo in format <org>/<repo>
// We do not want to require setting a path for local only settings so we generate
// our path from site url.
function createLocalRepoPath() {
  return (
    (site ?? "")
      .replace(/^https?:\/\//, "")
      .replaceAll("/", "-")
      .replaceAll(".", "-") + "/local-repository"
  )
}
