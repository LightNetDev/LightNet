import type { CollectionSlugOptions } from "@sveltia/cms"
import adminConfig from "virtual:lightnet/sveltiaAdminConfig"

/**
 * Slug options for an entry collection.
 *
 * Sveltia shows the slug editor and allows renaming saved entries unless `editable` says
 * otherwise, so it is always set explicitly. Renaming is never allowed because it changes
 * URLs and breaks references from other entries.
 *
 * @param generatedTemplate template used when the slug editor is hidden.
 */
export const slug = (generatedTemplate: string): CollectionSlugOptions =>
  adminConfig.experimental.showSlugField
    ? // Without a template, the slug has to be typed in on creation.
      { editable: ["create"] }
    : { template: generatedTemplate, editable: false }
