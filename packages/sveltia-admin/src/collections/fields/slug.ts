import type { CollectionSlugOptions } from "@sveltia/cms"
import adminConfig from "virtual:lightnet/sveltiaAdminConfig"

// Sveltia shows the slug editor and allows renaming saved entries unless
// `editable` says otherwise.
export const slug = (generatedTemplate: string): CollectionSlugOptions =>
  adminConfig.experimental.showSlugField
    ? { editable: ["create"] }
    : { template: generatedTemplate, editable: false }
