declare namespace Astro {
  interface IntegrationHooks {
    "lightnet:sitemap:setup": (options: {
      excludeRoute: (pattern: string) => void
    }) => void
  }
}
