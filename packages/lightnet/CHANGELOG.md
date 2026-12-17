# lightnet

## 4.14.3

### Patch Changes

- [#538](https://github.com/LightNetDev/LightNet/pull/538) [`3ba7d60`](https://github.com/LightNetDev/LightNet/commit/3ba7d60462f9ff8b12cae0ec32292db0e03badfd) - Give media more space below the header and bring the following section closer on details pages.

- [#536](https://github.com/LightNetDev/LightNet/pull/536) [`1e73666`](https://github.com/LightNetDev/LightNet/commit/1e73666406fe2c0a5e5ca475cf9519d33b042c77) - Reduce header transparency so images are less visible behind the navigation while scrolling.

## 4.14.2

### Patch Changes

- [#531](https://github.com/LightNetDev/LightNet/pull/531) [`ffc1923`](https://github.com/LightNetDev/LightNet/commit/ffc1923882f99570363a2a9256e657f34d78d5e8) - The experimental `CarouselSection` sets slide widths from a new `columns` prop instead of the `carousel-item--narrow` and `carousel-item--wide` classes.

- [#518](https://github.com/LightNetDev/LightNet/pull/518) [`bb71490`](https://github.com/LightNetDev/LightNet/commit/bb71490dae0a832469159ab3c76c2f05e1c7f1e3) - Keep the search page clear of the fixed header using one shared header height.

- [#530](https://github.com/LightNetDev/LightNet/pull/530) [`b60366a`](https://github.com/LightNetDev/LightNet/commit/b60366adc7887cbb93d49150f6437f3a6e83415f) - Keep the admin page out of the sitemap through a `lightnet:sitemap:setup` integration hook; update `lightnet` and `@lightnet/sveltia-admin` together.

- [#525](https://github.com/LightNetDev/LightNet/pull/525) [`27a61a5`](https://github.com/LightNetDev/LightNet/commit/27a61a52e19120848503dfbc42ebc76ad7941fc5) - Improve video embeds on details pages:
  
  - Embed YouTube links without `www`, such as `https://youtube.com/watch?v=…`, instead of showing an external link.
  - Play unlisted Vimeo videos: `player.vimeo.com/video/<id>?h=…` links keep their `h` parameter.
  - Show the external link instead of an empty player for YouTube and Vimeo links without a video ID.

## 4.14.1

### Patch Changes

- [#514](https://github.com/LightNetDev/LightNet/pull/514) [`99960f2`](https://github.com/LightNetDev/LightNet/commit/99960f27a87b5317e097ffa6dced004666719f36) - Update dependencies.

## 4.14.0

### Minor Changes

- [#485](https://github.com/LightNetDev/LightNet/pull/485) [`9306d4b`](https://github.com/LightNetDev/LightNet/commit/9306d4ba0e846bb856204dd8a85d175a46679ec5) - Improve search filters:
  
  - Wide layouts show the search input and filters in a sidebar that stays in view while scrolling. Narrow layouts show them behind a "Filters" button.
  - Filters only offer options that match the other filters and the search. Options that match nothing are disabled.
  - Filters with up to 20 options list them directly, sorted alphabetically, instead of in a dropdown. Long lists show four options until "Show all" is selected.
  - Active filters show as removable chips above the results. "Clear all" clears the search and all filters.
  - A "Results" heading shows the number of results. On small screens, a "Results" button closes the filters and scrolls to the results.
  - When nothing matches, a "Show all" button clears the search and filters.

- [#485](https://github.com/LightNetDev/LightNet/pull/485) [`9306d4b`](https://github.com/LightNetDev/LightNet/commit/9306d4ba0e846bb856204dd8a85d175a46679ec5) - Add translation keys for the search page. LightNet translates them for all built-in languages. If your site translates other languages, add these keys and run `lightnet check-translations` to find missing ones:
  
  - `ln.search.filters`: "Filters"
  - `ln.search.clear-filters`: "Clear all"
  - `ln.search.results`: "Results"
  - `ln.show-all`: "Show all"
  - `ln.show-less`: "Show less"

### Patch Changes

- [#485](https://github.com/LightNetDev/LightNet/pull/485) [`9306d4b`](https://github.com/LightNetDev/LightNet/commit/9306d4ba0e846bb856204dd8a85d175a46679ec5) - Make search results easier to scan:
  
  - Result rows are more compact, especially on small screens, with larger video thumbnails.
  - Titles stand out more than authors, and descriptions are easier to read.
  - Rows show the language next to the authors, unless a language filter is set.
  - Hovering a row outlines the cover, as in media galleries, and underlines the title.
  - The search field is larger, with the search icon inside it.
  - Long category labels are shortened instead of wrapping.

- [#485](https://github.com/LightNetDev/LightNet/pull/485) [`9306d4b`](https://github.com/LightNetDev/LightNet/commit/9306d4ba0e846bb856204dd8a85d175a46679ec5) - Make the search page faster:
  
  - The search index loads together with the page scripts, and only once.
  - Changing a filter no longer reruns the text search.
  - Other pages prefetch the search index after they have loaded.

- [#485](https://github.com/LightNetDev/LightNet/pull/485) [`9306d4b`](https://github.com/LightNetDev/LightNet/commit/9306d4ba0e846bb856204dd8a85d175a46679ec5) - Improve search text matching:
  
  - Every word must match, but words can match in different fields. For example, an author's name together with a word from the title finds the Media Item.
  - Put words in quotation marks to search for a phrase, for example `"Gospel of John"`.

## 4.13.0

### Minor Changes

- [#508](https://github.com/LightNetDev/LightNet/pull/508) [`e65d6f0`](https://github.com/LightNetDev/LightNet/commit/e65d6f01815312bd1800fc1dc622c3b63455c2fd) - Link translations of a media item for search engines. When search indexing is allowed, details pages add `hreflang` alternate links to all media items that share their `commonId`, and their JSON-LD lists the other translations as `workTranslation`. If media items with the same `commonId` share a language, the alternate links are skipped for that group.
  
  The sitemap now only lists the default locale version of details pages. The other locale versions point their canonical URL at it, so search engines no longer receive conflicting language alternates for details pages.

## 4.12.2

### Patch Changes

- [#500](https://github.com/LightNetDev/LightNet/pull/500) [`995eddd`](https://github.com/LightNetDev/LightNet/commit/995eddd7a5061a558cb51f5ef02da3235d9d7be1) - Open Graph images now use the text direction of the media item's language instead of the site's default language. For example, a Farsi media item gets a right-to-left layout on an English site.

## 4.12.1

### Patch Changes

- [#498](https://github.com/LightNetDev/LightNet/pull/498) [`9a232ab`](https://github.com/LightNetDev/LightNet/commit/9a232abb5b3cf5370f631216ec5646441e8bfd2e) - Make the `frontmatter` prop of `MarkdownPage` optional again. Custom layouts that use `MarkdownPage` from `lightnet/components` no longer fail `astro check` when they don't pass `frontmatter`.

## 4.12.0

### Minor Changes

- [#488](https://github.com/LightNetDev/LightNet/pull/488) [`0579eaf`](https://github.com/LightNetDev/LightNet/commit/0579eafa34b8b61434f0db601ca10a6aed4d1e34) - Add `override.footer` to replace the footer component. Deprecate `footerComponent` while continuing to support it: its value is copied to `override.footer` unless the new setting is provided.
  
  Add `inject.head` to inject a component into the HTML head. Deprecate `headComponent` while continuing to support it: its value is copied to `inject.head` unless the new setting is provided.

### Patch Changes

- [#488](https://github.com/LightNetDev/LightNet/pull/488) [`0579eaf`](https://github.com/LightNetDev/LightNet/commit/0579eafa34b8b61434f0db601ca10a6aed4d1e34) - Update dependencies.

## 4.11.2

### Patch Changes

- [#483](https://github.com/LightNetDev/LightNet/pull/483) [`4cffda8`](https://github.com/LightNetDev/LightNet/commit/4cffda83df30250f8fbfab951ee788a0986737e0) - Update dependencies.

- [#483](https://github.com/LightNetDev/LightNet/pull/483) [`4cffda8`](https://github.com/LightNetDev/LightNet/commit/4cffda83df30250f8fbfab951ee788a0986737e0) - Make homepage mobile layout a bit more dense.

## 4.11.1

### Patch Changes

- [#481](https://github.com/LightNetDev/LightNet/pull/481) [`c8bd2a3`](https://github.com/LightNetDev/LightNet/commit/c8bd2a33c345bff6b3bded43115ed90cc8dde573) - Use direct Lucide icon imports instead of importing from the package barrel.

- [#481](https://github.com/LightNetDev/LightNet/pull/481) [`c8bd2a3`](https://github.com/LightNetDev/LightNet/commit/c8bd2a33c345bff6b3bded43115ed90cc8dde573) - Give the hero search bar a translucent glass background with backdrop blur.

- [#481](https://github.com/LightNetDev/LightNet/pull/481) [`c8bd2a3`](https://github.com/LightNetDev/LightNet/commit/c8bd2a33c345bff6b3bded43115ed90cc8dde573) - Add a subtle gradient at the bottom of the main section to blend into the footer.

## 4.11.0

### Minor Changes

- [#479](https://github.com/LightNetDev/LightNet/pull/479) [`d152514`](https://github.com/LightNetDev/LightNet/commit/d152514a2a637cdb6f6fb8ad8f83702a5e7e246a) - Add `disableOpenGraphImages` to skip generating Open Graph images and use media cover images for Open Graph and Twitter previews instead. Generation remains enabled by default.

- [#479](https://github.com/LightNetDev/LightNet/pull/479) [`d152514`](https://github.com/LightNetDev/LightNet/commit/d152514a2a637cdb6f6fb8ad8f83702a5e7e246a) - Add cover-colored gradients to the opening section of details pages, with softer cover shadows and clearer primary actions. Share color extraction with Open Graph images, persist calculated colors in Astro's cache directory across builds, and use CSS custom properties to keep gradient styles independent of the number of covers.

### Patch Changes

- [#479](https://github.com/LightNetDev/LightNet/pull/479) [`d152514`](https://github.com/LightNetDev/LightNet/commit/d152514a2a637cdb6f6fb8ad8f83702a5e7e246a) - Use color tint for HighlightSection coloring.

- [#479](https://github.com/LightNetDev/LightNet/pull/479) [`d152514`](https://github.com/LightNetDev/LightNet/commit/d152514a2a637cdb6f6fb8ad8f83702a5e7e246a) - Add transparent effect to headerbar.

- [#479](https://github.com/LightNetDev/LightNet/pull/479) [`d152514`](https://github.com/LightNetDev/LightNet/commit/d152514a2a637cdb6f6fb8ad8f83702a5e7e246a) - Add performance improvements for open-graph image generation.

## 4.10.0

### Minor Changes

- [#477](https://github.com/LightNetDev/LightNet/pull/477) [`67d9a6e`](https://github.com/LightNetDev/LightNet/commit/67d9a6eab378697f0baa80b70939b69c8fbdf237) - Add Open Graph and Twitter metadata to detail pages, with generated share images that preserve the full cover alongside the title and authors. Cards use cover-inspired backgrounds and the media type’s cover decoration. Sharp is now a peer dependency.

### Patch Changes

- [#477](https://github.com/LightNetDev/LightNet/pull/477) [`67d9a6e`](https://github.com/LightNetDev/LightNet/commit/67d9a6eab378697f0baa80b70939b69c8fbdf237) - Update dependencies.

## 4.9.0

### Minor Changes

- [#475](https://github.com/LightNetDev/LightNet/pull/475) [`24a5813`](https://github.com/LightNetDev/LightNet/commit/24a58138e83824c7f740b77c2373f152c6d02eb7) - Support `SoftwareApplication` and `WebPage` as media type structured data classifications in JSON definitions and the admin interface. For these types, use the first content entry's HTTP(S) link as the resource URL and identify the LightNet detail page with `mainEntityOfPage`. Retain the detail URL when the first entry is an upload or has no valid HTTP(S) URL.

## 4.8.0

### Minor Changes

- [#473](https://github.com/LightNetDev/LightNet/pull/473) [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6) - Add an optional `schemaType` field to media types, supporting `CreativeWork`, `Book`, `Article`, `DigitalDocument`, `AudioObject`, `VideoObject`, and `ImageObject`. Explicit types determine the main JSON-LD type independently of the page layout, while audio, video, and document files retain their own types. Omitting the field preserves automatic inference. The field is also available in the admin interface.

### Patch Changes

- [#473](https://github.com/LightNetDev/LightNet/pull/473) [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6) - Add canonical information to pages.

- [#473](https://github.com/LightNetDev/LightNet/pull/473) [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6) - Add a `head` slot to `Page` for custom head content and an optional `jsonLd` prop to `DetailsPage` for safely rendering structured data in the page head.
  
  Generate JSON-LD for audio, video, and default media detail pages, including descriptive item metadata, recognized file encodings, video player URLs, and individual audio tracks.

- [#473](https://github.com/LightNetDev/LightNet/pull/473) [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6) - Fix carousel accessibility by removing group role from items.

- [#473](https://github.com/LightNetDev/LightNet/pull/473) [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6) - Removed behaviour around adding Astro base path.

- [#473](https://github.com/LightNetDev/LightNet/pull/473) [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6) - Update dependencies.

## 4.7.1

### Patch Changes

- [#469](https://github.com/LightNetDev/LightNet/pull/469) [`a0961c4`](https://github.com/LightNetDev/LightNet/commit/a0961c40fdc30a93d3d5c814343f9c12ec26b2ef) - Warn about user-defined ln.* translation overrides that no longer match a built-in English key. Include source filenames and check unused keys without failing check-translations for stale overrides alone.

- [#469](https://github.com/LightNetDev/LightNet/pull/469) [`a0961c4`](https://github.com/LightNetDev/LightNet/commit/a0961c40fdc30a93d3d5c814343f9c12ec26b2ef) - Only record translation keys requested during the build, so check-translations no longer reports missing translations for unused built-in or user keys.

## 4.7.0

### Minor Changes

- [#465](https://github.com/LightNetDev/LightNet/pull/465) [`24f5b61`](https://github.com/LightNetDev/LightNet/commit/24f5b614c50ef355f595644b9b0763e00a2210cd) - Generate XML sitemaps automatically using Astro's sitemap integration and LightNet's site languages. Respect an explicitly configured `@astrojs/sitemap` integration for custom sitemap behavior.

- [#465](https://github.com/LightNetDev/LightNet/pull/465) [`24f5b61`](https://github.com/LightNetDev/LightNet/commit/24f5b614c50ef355f595644b9b0763e00a2210cd) - Automatically generate robots.txt allowing crawling and linking to the sitemap index using Astro's site and base configuration. Preserve user-provided robots.txt files in the public directory and skip generation when search indexing is disabled.

## 4.6.3

### Patch Changes

- [#458](https://github.com/LightNetDev/LightNet/pull/458) [`c1eb520`](https://github.com/LightNetDev/LightNet/commit/c1eb520dceae028e46c7b6b93a8a02c2a5169ccb) - Inline the view transition opt-in CSS in the page head to prevent browsers from aborting page transitions before the external stylesheet loads.

## 4.6.2

### Patch Changes

- [#456](https://github.com/LightNetDev/LightNet/pull/456) [`2c49737`](https://github.com/LightNetDev/LightNet/commit/2c4973792aa695a2b19acc04744aca39bb7f868d) - Render relative MP4 upload URLs in the native video player instead of the external-link fallback.

- [#456](https://github.com/LightNetDev/LightNet/pull/456) [`2c49737`](https://github.com/LightNetDev/LightNet/commit/2c4973792aa695a2b19acc04744aca39bb7f868d) - Update dependencies.

## 4.6.1

### Patch Changes

- [#451](https://github.com/LightNetDev/LightNet/pull/451) [`9d61e70`](https://github.com/LightNetDev/LightNet/commit/9d61e70cc322e818c5d527801e9f35c956907d36) - Test github release workflow.

## 4.6.0

### Minor Changes

- [#449](https://github.com/LightNetDev/LightNet/pull/449) [`b4b1ba9`](https://github.com/LightNetDev/LightNet/commit/b4b1ba9e591af8f6870f2b3eb04029820a008393) - Support passing Markdown frontmatter to Page props.

### Patch Changes

- [#449](https://github.com/LightNetDev/LightNet/pull/449) [`b4b1ba9`](https://github.com/LightNetDev/LightNet/commit/b4b1ba9e591af8f6870f2b3eb04029820a008393) - Make globe icon in footer language selection menu clickable.

- [#449](https://github.com/LightNetDev/LightNet/pull/449) [`b4b1ba9`](https://github.com/LightNetDev/LightNet/commit/b4b1ba9e591af8f6870f2b3eb04029820a008393) - Update dependencies

## 4.5.2

### Patch Changes

- [#435](https://github.com/LightNetDev/LightNet/pull/435) [`0b1a76e`](https://github.com/LightNetDev/LightNet/commit/0b1a76ed07fd6a7c2cf573a5399e67dabf23786f) - Update dependencies

## 4.5.1

### Patch Changes

- [#421](https://github.com/LightNetDev/LightNet/pull/421) [`9935fa9`](https://github.com/LightNetDev/LightNet/commit/9935fa94b22a4f70d09ac7118ee9abc1c63bfad3) - Update dependencies.

## 4.5.0

### Minor Changes

- [#417](https://github.com/LightNetDev/LightNet/pull/417) [`ce1eaa9`](https://github.com/LightNetDev/LightNet/commit/ce1eaa9acf8dc50b6cd413be3553c53068b4d234) - Add disableOverlay property to Hero Section.

### Patch Changes

- [#417](https://github.com/LightNetDev/LightNet/pull/417) [`ce1eaa9`](https://github.com/LightNetDev/LightNet/commit/ce1eaa9acf8dc50b6cd413be3553c53068b4d234) - Update dependencies

## 4.4.3

### Patch Changes

- [#415](https://github.com/LightNetDev/LightNet/pull/415) [`af6b338`](https://github.com/LightNetDev/LightNet/commit/af6b338bb84a45f6a45dc72c9f7be5a6d315c76b) - Update dependencies

- [#415](https://github.com/LightNetDev/LightNet/pull/415) [`af6b338`](https://github.com/LightNetDev/LightNet/commit/af6b338bb84a45f6a45dc72c9f7be5a6d315c76b) - Respect prefers reduced motion from main menu, toast and view transistion.

## 4.4.2

### Patch Changes

- [#413](https://github.com/LightNetDev/LightNet/pull/413) [`3bdac34`](https://github.com/LightNetDev/LightNet/commit/3bdac343f7a0d18c63e5fb25c306b4eb2a3af9be) - Update dependencies after setting pnpm minReleaseAge to one day.

## 4.4.1

### Patch Changes

- [#411](https://github.com/LightNetDev/LightNet/pull/411) [`d604857`](https://github.com/LightNetDev/LightNet/commit/d604857b64c48d769604d4e9027205ef9c39c51f) - Update dependencies

## 4.4.0

### Minor Changes

- [#409](https://github.com/LightNetDev/LightNet/pull/409) [`6d214f6`](https://github.com/LightNetDev/LightNet/commit/6d214f6b620dc00b8860da50006778649e977d59) - Add ` disallowSearchIndexing` settings to exclude entire site or pages from search engines.

### Patch Changes

- [#409](https://github.com/LightNetDev/LightNet/pull/409) [`6d214f6`](https://github.com/LightNetDev/LightNet/commit/6d214f6b620dc00b8860da50006778649e977d59) - Improved footer layout

## 4.3.0

### Minor Changes

- [#405](https://github.com/LightNetDev/LightNet/pull/405) [`522ffae`](https://github.com/LightNetDev/LightNet/commit/522ffaed830b9e68f5479567ee326c5439ea0f27) - Add a footer language selector with shared locale-path logic and a footer-specific accessible label.

- [#408](https://github.com/LightNetDev/LightNet/pull/408) [`d0aaa12`](https://github.com/LightNetDev/LightNet/commit/d0aaa12477bec601bcd10d46290f287dc2174b60) - Support a `{{year}}` placeholder in localized footer text.

### Patch Changes

- [#407](https://github.com/LightNetDev/LightNet/pull/407) [`e5fa59b`](https://github.com/LightNetDev/LightNet/commit/e5fa59bbfce0aca158db08c91201fc8e03ecbaeb) - Update dependencies

- [#405](https://github.com/LightNetDev/LightNet/pull/405) [`522ffae`](https://github.com/LightNetDev/LightNet/commit/522ffaed830b9e68f5479567ee326c5439ea0f27) - Rename the shared language selection translation key to `ln.select-language` and update all locale files, comments, and call sites. This changes the public translation key used by downstream custom translations.

## 4.2.1

### Patch Changes

- [#401](https://github.com/LightNetDev/LightNet/pull/401) [`b3db519`](https://github.com/LightNetDev/LightNet/commit/b3db519e7c0492b66f6aa26875cb91fe841fcdd5) - Adjusted footer link separator and wrapping behavior to use the updated CSS-only footer layout.

- [#404](https://github.com/LightNetDev/LightNet/pull/404) [`5acab49`](https://github.com/LightNetDev/LightNet/commit/5acab49ca79078edbba3868b9b7bce249b2fca8a) - Update dependencies.

## 4.2.0

### Minor Changes

- [#394](https://github.com/LightNetDev/LightNet/pull/394) [`d8a1a2d`](https://github.com/LightNetDev/LightNet/commit/d8a1a2d9049b0fe0d37402f9e2435480fcaa0e15) - LightNet now adds a `data-should-track` attribute to the root `html` element
  for `Page` and `MarkdownPage` layouts by default. Analytics integrations can
  use this attribute to decide whether a page should be tracked.

  You can opt out for an individual page by passing `disableShouldTrack` to
  `Page` or `MarkdownPage`. This change does not add analytics on its own; it
  only exposes a per-page signal for integrations such as `@lightnet/plausible`.

### Patch Changes

- [#394](https://github.com/LightNetDev/LightNet/pull/394) [`d8a1a2d`](https://github.com/LightNetDev/LightNet/commit/d8a1a2d9049b0fe0d37402f9e2435480fcaa0e15) - Update dependencies

## 4.1.1

### Patch Changes

- [#391](https://github.com/LightNetDev/LightNet/pull/391) [`384e125`](https://github.com/LightNetDev/LightNet/commit/384e1259e3b0d18f7f93e2c83ec2e40952bbe5fd) - Support protocol-less external URLs such as `example.com`

- [#391](https://github.com/LightNetDev/LightNet/pull/391) [`384e125`](https://github.com/LightNetDev/LightNet/commit/384e1259e3b0d18f7f93e2c83ec2e40952bbe5fd) - Flip external link icon and share icon on rtl locales.

- [#391](https://github.com/LightNetDev/LightNet/pull/391) [`384e125`](https://github.com/LightNetDev/LightNet/commit/384e1259e3b0d18f7f93e2c83ec2e40952bbe5fd) - Details page default to "Open" if they do not know a file extension

- [#391](https://github.com/LightNetDev/LightNet/pull/391) [`384e125`](https://github.com/LightNetDev/LightNet/commit/384e1259e3b0d18f7f93e2c83ec2e40952bbe5fd) - Update dependencies

## 4.1.0

### Minor Changes

- [#386](https://github.com/LightNetDev/LightNet/pull/386) [`3297d11`](https://github.com/LightNetDev/LightNet/commit/3297d11b8ae2d5d569291f72048f06ce0a99b556) Thanks [@vilgax-the-villain-with-99bugs](https://github.com/vilgax-the-villain-with-99bugs)! - Added customizable footer text and links.

- [#387](https://github.com/LightNetDev/LightNet/pull/387) [`d7969dc`](https://github.com/LightNetDev/LightNet/commit/d7969dcaa65417316b129f50602d3473813f52fe) Thanks [@smn-cds](https://github.com/smn-cds)! - Add `tConfigField` and `tContentField` to LightNet's i18n locals to distinguish
  between inline translation maps from config fields and content fields.

  These helpers resolve inline translation maps for the current locale while
  preserving the existing `tMap` helper for cases where the field context is
  provided manually.

### Patch Changes

- [#387](https://github.com/LightNetDev/LightNet/pull/387) [`d7969dc`](https://github.com/LightNetDev/LightNet/commit/d7969dcaa65417316b129f50602d3473813f52fe) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

## 4.0.8

### Patch Changes

- [#382](https://github.com/LightNetDev/LightNet/pull/382) [`c6c8f31`](https://github.com/LightNetDev/LightNet/commit/c6c8f31adf464a842739f2b99d858aa0ba5d43e9) Thanks [@smn-cds](https://github.com/smn-cds)! - Update internal dependency marked to v18

- [#382](https://github.com/LightNetDev/LightNet/pull/382) [`c6c8f31`](https://github.com/LightNetDev/LightNet/commit/c6c8f31adf464a842739f2b99d858aa0ba5d43e9) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

## 4.0.7

### Patch Changes

- [#380](https://github.com/LightNetDev/LightNet/pull/380) [`4efb5b5`](https://github.com/LightNetDev/LightNet/commit/4efb5b5bf4fccc1f6314911e1cfb395c0488ff98) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

- [#380](https://github.com/LightNetDev/LightNet/pull/380) [`4efb5b5`](https://github.com/LightNetDev/LightNet/commit/4efb5b5bf4fccc1f6314911e1cfb395c0488ff98) Thanks [@smn-cds](https://github.com/smn-cds)! - Update pnpm settings to make supply chain attacks less likely

## 4.0.6

### Patch Changes

- [#378](https://github.com/LightNetDev/LightNet/pull/378) [`bc3d294`](https://github.com/LightNetDev/LightNet/commit/bc3d2949baacb6c577770de18902ddbd04ede10f) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

## 4.0.5

### Patch Changes

- [#376](https://github.com/LightNetDev/LightNet/pull/376) [`f652369`](https://github.com/LightNetDev/LightNet/commit/f652369745ab9886f71dc1daefd8020b700eadca) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix exported Language type.

## 4.0.4

### Patch Changes

- [#374](https://github.com/LightNetDev/LightNet/pull/374) [`efcedcf`](https://github.com/LightNetDev/LightNet/commit/efcedcf6ef06e16e2b9151e14de8dd8337ff76da) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

- [#374](https://github.com/LightNetDev/LightNet/pull/374) [`efcedcf`](https://github.com/LightNetDev/LightNet/commit/efcedcf6ef06e16e2b9151e14de8dd8337ff76da) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix "Powered by LightNet" button is not clickable on details page.

## 4.0.3

### Patch Changes

- [#372](https://github.com/LightNetDev/LightNet/pull/372) [`e5eb8b0`](https://github.com/LightNetDev/LightNet/commit/e5eb8b06a7684bf5d9090f885e04fcc5eea417ac) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix dev translation HMR so editing `src/translations/*.yml` invalidates the full SSR importer chain and refreshes translated UI content.

- [#372](https://github.com/LightNetDev/LightNet/pull/372) [`e5eb8b0`](https://github.com/LightNetDev/LightNet/commit/e5eb8b06a7684bf5d9090f885e04fcc5eea417ac) Thanks [@smn-cds](https://github.com/smn-cds)! - Restore Language type export from "lightnet"

## 4.0.2

### Patch Changes

- [#370](https://github.com/LightNetDev/LightNet/pull/370) [`1256c94`](https://github.com/LightNetDev/LightNet/commit/1256c94010948c2ab09f51ce26dfd5ed90e6e3e8) Thanks [@smn-cds](https://github.com/smn-cds)! - Publish the LightNet v4 documentation.

  For upgrade steps, see https://docs.lightnet.community/run/upgrade-to/v4/

## 4.0.1

### Patch Changes

- [#368](https://github.com/LightNetDev/LightNet/pull/368) [`e47f57b`](https://github.com/LightNetDev/LightNet/commit/e47f57b620ef269f49341e976d71b50e42c23f8a) Thanks [@smn-cds](https://github.com/smn-cds)! - Limit published package contents to runtime files only.

## 4.0.0

### Major Changes

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - LightNet now targets Astro v6, so sites using LightNet should upgrade their Astro app and follow the Astro v6 migration guide.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - LightNet no longer injects Astro `i18n` routing config during setup, and locale-aware code should now use `Astro.locals.i18n.currentLocale`.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Label fields now use explicit inline locale maps across config and content, and `t(...)` treats string input strictly as a translation key.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - `MediaGallerySection` props were renamed for clarity, with `layout` becoming `itemWidth`, `viewLayout` becoming `layout`, and the default layout changing to `"carousel"`.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Media item `content` entries now require explicit typed objects with `type: "upload"` or `type: "link"`.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - DaisyUI was removed from LightNet's built-in Tailwind configuration, so projects using `dy-` classes must install and configure DaisyUI themselves.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Deprecated `media-types.detailsPage.coverStyle` support was removed, and cover styling now belongs at top-level `coverImageStyle`.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - The `verifySchema` and `verifySchemaAsync` utility exports were removed from `lightnet/utils`.
  Replace them with Zod's native parse functions.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Collection ownership was reversed from `media[].collections` to `media-collections[].mediaItems`, so collections now define membership and order directly.

### Minor Changes

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - User translation keys no longer need the `x.` prefix, so custom keys can use direct names like `site.title` while built-in LightNet keys remain under `ln.*`.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - LightNet now uses Lucide icons, and projects should update custom icon names from the deprecated `mdi--` prefix to `lucide--`.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - LightNet no longer depends on `@astrojs/tailwind`, so sites should remove that package and use LightNet's built-in Tailwind implementation instead.

### Patch Changes

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - `commonId` is now optional for media items in both `lightnet` schema validation and `@lightnet/sveltia-admin`.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Avoid a dev-time Vite dependency re-optimization caused by mutating Astro integrations during startup.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Export `pathWithBase` from `lightnet/utils` and use that public entrypoint inside `@lightnet/sveltia-admin` so published installs resolve the media edit button controller correctly.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Strip the Astro `base` path before resolving the current locale from the URL pathname so localized pages render with the correct site language under deployments like `/docs/de/...`.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Preserve inline Vite PostCSS options when LightNet injects Tailwind and Autoprefixer so existing user plugins and PostCSS settings are not dropped.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix i18n missing-key detection so translations are validated by key presence instead of comparing the translated value to the key.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Respect Astro `base` paths when LightNet builds internal page and API URLs so localized links, redirects, search form actions, and search API requests work correctly under subpath deployments such as `/docs`.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Deduplicate media-collection memberships so repeated media items in one collection do not render the same collection multiple times.

## 3.12.2

### Patch Changes

- [#359](https://github.com/LightNetDev/LightNet/pull/359) [`1e71adf`](https://github.com/LightNetDev/LightNet/commit/1e71adfd03c218efeb06a20b73132a688a7d0ce3) Thanks [@smn-cds](https://github.com/smn-cds)! - Remove internal image path collection

## 3.12.1

### Patch Changes

- [#356](https://github.com/LightNetDev/LightNet/pull/356) [`81e5749`](https://github.com/LightNetDev/LightNet/commit/81e57498caa24c480bab43b1f368c9028637dad6) Thanks [@smn-cds](https://github.com/smn-cds)! - **Remove code for experimental Admin UI.**

  We are exploring a different way to implement it. Yet we consider reusing this code later.

- [#358](https://github.com/LightNetDev/LightNet/pull/358) [`ca9f983`](https://github.com/LightNetDev/LightNet/commit/ca9f98337e35878761d353916b189ce7364ddbf2) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies, disable i18next support notice

- [#356](https://github.com/LightNetDev/LightNet/pull/356) [`81e5749`](https://github.com/LightNetDev/LightNet/commit/81e57498caa24c480bab43b1f368c9028637dad6) Thanks [@smn-cds](https://github.com/smn-cds)! - Remove unused internal `getRawMediaItems` function.

- [#354](https://github.com/LightNetDev/LightNet/pull/354) [`1c3c7ea`](https://github.com/LightNetDev/LightNet/commit/1c3c7eac0384f9c57da89c2abddabd91c20dcfa2) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix search input background on IOS safari

- [#354](https://github.com/LightNetDev/LightNet/pull/354) [`1c3c7ea`](https://github.com/LightNetDev/LightNet/commit/1c3c7eac0384f9c57da89c2abddabd91c20dcfa2) Thanks [@smn-cds](https://github.com/smn-cds)! - Do not apply TailwindCSS base styles to every page by default.

## 3.12.0

### Minor Changes

- [#351](https://github.com/LightNetDev/LightNet/pull/351) [`a1f63bf`](https://github.com/LightNetDev/LightNet/commit/a1f63bfa30448fdf58bfb1ff24007caa750349e0) Thanks [@smn-cds](https://github.com/smn-cds)! - Add an external fallback UI for audio content so non-mp3 URLs show a player-style link that opens in a new tab.

- [#351](https://github.com/LightNetDev/LightNet/pull/351) [`a1f63bf`](https://github.com/LightNetDev/LightNet/commit/a1f63bfa30448fdf58bfb1ff24007caa750349e0) Thanks [@smn-cds](https://github.com/smn-cds)! - Add a fallback in the video player so any video URL can be used on the "video" details page. Unsupported providers now render a poster-style link that opens the video on the external site.

## 3.11.0

### Minor Changes

- [#347](https://github.com/LightNetDev/LightNet/pull/347) [`17ea3d9`](https://github.com/LightNetDev/LightNet/commit/17ea3d9b599d9456b36e1974d3a8f5dc7d39fb65) Thanks [@ajjn](https://github.com/ajjn)! - Add translation for Urdu

### Patch Changes

- [#344](https://github.com/LightNetDev/LightNet/pull/344) [`a48d2a7`](https://github.com/LightNetDev/LightNet/commit/a48d2a7ec9b782c763950b02cdbe420b1ed000ec) Thanks [@smn-cds](https://github.com/smn-cds)! - Remove preload React logic

## 3.10.8

### Patch Changes

- [#340](https://github.com/LightNetDev/LightNet/pull/340) [`6162179`](https://github.com/LightNetDev/LightNet/commit/6162179b90e987359934bd08ac9d4500eb560e25) Thanks [@smn-cds](https://github.com/smn-cds)! - Tighten locale detection to avoid partial matches

  When the URL path starts with a locale-like prefix, only full segment matches should be treated as a locale. Previously `/enx` was parsed as locale `en`; now only `/en/...` (or just `/en`) will match.

- [#346](https://github.com/LightNetDev/LightNet/pull/346) [`2bc1560`](https://github.com/LightNetDev/LightNet/commit/2bc15600b0a9bcfc3410f155191b7ea1c9c5306a) Thanks [@smn-cds](https://github.com/smn-cds)! - Fixes an issue where top menus would not close when tapping outside the menu on iOS Safari.
  This update also improves overall menu accessibility.

- [#345](https://github.com/LightNetDev/LightNet/pull/345) [`1e6cddb`](https://github.com/LightNetDev/LightNet/commit/1e6cddba0e783f9d59da7d36dd154dbcd784ed6b) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix menu not working on ios safari

- [#340](https://github.com/LightNetDev/LightNet/pull/340) [`6162179`](https://github.com/LightNetDev/LightNet/commit/6162179b90e987359934bd08ac9d4500eb560e25) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

## 3.10.7

### Patch Changes

- [#337](https://github.com/LightNetDev/LightNet/pull/337) [`ac32a7f`](https://github.com/LightNetDev/LightNet/commit/ac32a7f35b58d5aff39dd45531d77247ae24c61f) Thanks [@smn-cds](https://github.com/smn-cds)! - Do not use ALL CAPS casing for primary buttons.

- [#337](https://github.com/LightNetDev/LightNet/pull/337) [`ac32a7f`](https://github.com/LightNetDev/LightNet/commit/ac32a7f35b58d5aff39dd45531d77247ae24c61f) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

## 3.10.6

### Patch Changes

- [#333](https://github.com/LightNetDev/LightNet/pull/333) [`539a377`](https://github.com/LightNetDev/LightNet/commit/539a377702df9213d0869ae63646f569c10b1867) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

## 3.10.5

### Patch Changes

- [#331](https://github.com/LightNetDev/LightNet/pull/331) [`cdacfdf`](https://github.com/LightNetDev/LightNet/commit/cdacfdfca311469248cb7d1ac0b46f92d9fd5521) Thanks [@smn-cds](https://github.com/smn-cds)! - Experimenatl Admin UI: support editing categories and collections

## 3.10.4

### Patch Changes

- [#329](https://github.com/LightNetDev/LightNet/pull/329) [`1730ef6`](https://github.com/LightNetDev/LightNet/commit/1730ef6f769d4c0d8fb22acdb86eaf19c3a32b2c) Thanks [@smn-cds](https://github.com/smn-cds)! - Improve performance of react i18n context.

## 3.10.3

### Patch Changes

- [#327](https://github.com/LightNetDev/LightNet/pull/327) [`9f1e468`](https://github.com/LightNetDev/LightNet/commit/9f1e468cc296e62788586a3f3c6f245c8bc0cec9) Thanks [@smn-cds](https://github.com/smn-cds)! - Gracefully handle missing translations in React components to avoid runtime crashes.

## 3.10.2

### Patch Changes

- [#325](https://github.com/LightNetDev/LightNet/pull/325) [`07b71f4`](https://github.com/LightNetDev/LightNet/commit/07b71f4d44f8e005aafb48bedc347f14c71e182a) Thanks [@smn-cds](https://github.com/smn-cds)! - Refactor internal react i18n logic.

## 3.10.1

### Patch Changes

- [#321](https://github.com/LightNetDev/LightNet/pull/321) [`87e0faf`](https://github.com/LightNetDev/LightNet/commit/87e0faf4ba7a6615d60e755385479092c5d2aa84) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

- [#321](https://github.com/LightNetDev/LightNet/pull/321) [`87e0faf`](https://github.com/LightNetDev/LightNet/commit/87e0faf4ba7a6615d60e755385479092c5d2aa84) Thanks [@smn-cds](https://github.com/smn-cds)! - Start implementing integrated experimental Admin UI.

- [#321](https://github.com/LightNetDev/LightNet/pull/321) [`87e0faf`](https://github.com/LightNetDev/LightNet/commit/87e0faf4ba7a6615d60e755385479092c5d2aa84) Thanks [@smn-cds](https://github.com/smn-cds)! - Astro 5.14.8 resolves relative image paths like `image/my-image.jpg` without a `./` prefix, so remove the manual prefixing in `packages/lightnet/src/content/astro-image.ts`. See [Astro's release notes for version 5.14.8](https://github.com/withastro/astro/releases/tag/astro%405.14.8).

- [#323](https://github.com/LightNetDev/LightNet/pull/323) [`a2e6980`](https://github.com/LightNetDev/LightNet/commit/a2e6980b2866795b1517dc7a916698f5d92231b1) Thanks [@smn-cds](https://github.com/smn-cds)! - Remove the unsupported `maxWidth` option from `MediaGallerySection` and `CategoriesSection`.

  The option never worked correctly, but our docs previously only mentioned that in a note. Tighten the typings and runtime guardrails so that consumers see explicit feedback instead of misconfiguring the component.

## 3.10.0

### Minor Changes

- [#315](https://github.com/LightNetDev/LightNet/pull/315) [`f01fd72`](https://github.com/LightNetDev/LightNet/commit/f01fd728efe1577248db40111b9dfe5bd1a33423) Thanks [@smn-cds](https://github.com/smn-cds)! - Add optional LightNet credits footer
  - Adds `credits: boolean` to LightNet config to show a “Built with LightNet” footer; default is `false`
  - Footer includes LightNet logo/text and appears when no `CustomFooter` is provided
  - Adds i18n key `ln.footer.powered-by-lightnet` (English + AI generated translations provided)
  - Enable via `astro.config.mjs`, lightnet config: `credits: true` (PR #315)

## 3.9.1

### Patch Changes

- [#312](https://github.com/LightNetDev/LightNet/pull/312) [`cda4af5`](https://github.com/LightNetDev/LightNet/commit/cda4af5e48d365ba7704c562874ba9fe7423ec79) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix SearchSection padding

## 3.9.0

### Minor Changes

- [#309](https://github.com/LightNetDev/LightNet/pull/309) [`5ea2c13`](https://github.com/LightNetDev/LightNet/commit/5ea2c139e52a20b951643530dd0a57e50ed04ad1) Thanks [@smn-cds](https://github.com/smn-cds)! - Media type config: Added `coverImageStyle`
  - Introduced a new `coverImageStyle` option for media type configuration.
  - Controls how cover images are rendered for media items.

  Supported values:
  - `"default"` — unmodified media item image (default)
  - `"book"` — styled as a book cover (book fold, sharper edges)
  - `"video"` — forced 16:9 aspect ratio, ⚠️ removed filling up with a black background but scale the image to cover the whole cover area.

  #### Deprecation Notice

  The existing `detailsPage.coverStyle` option is now deprecated and will be removed in a future major release. Use `coverImageStyle` instead.

- [#309](https://github.com/LightNetDev/LightNet/pull/309) [`5ea2c13`](https://github.com/LightNetDev/LightNet/commit/5ea2c139e52a20b951643530dd0a57e50ed04ad1) Thanks [@smn-cds](https://github.com/smn-cds)! - `MediaGallerySection`: Added `carousel` layout option
  - Introduced a new `viewLayout` prop for `MediaGallerySection`.
  - Supported values:
    - `"grid"` (default; existing behavior)
    - `"carousel"` (new; renders items in a horizontal carousel)
  - This change is **backwards-compatible**. Existing usages without `viewLayout` will continue to render as a grid.

  ### Example

  ```astro
  <MediaGallerySection
    title={t("x.home.our-latest-books")}
    items={latestBooks}
    layout="book"
    viewLayout="carousel"
  />
  ```

- [#309](https://github.com/LightNetDev/LightNet/pull/309) [`5ea2c13`](https://github.com/LightNetDev/LightNet/commit/5ea2c139e52a20b951643530dd0a57e50ed04ad1) Thanks [@smn-cds](https://github.com/smn-cds)! - Added Kazakh language.

### Patch Changes

- [#309](https://github.com/LightNetDev/LightNet/pull/309) [`5ea2c13`](https://github.com/LightNetDev/LightNet/commit/5ea2c139e52a20b951643530dd0a57e50ed04ad1) Thanks [@smn-cds](https://github.com/smn-cds)! - Improved page styling: shadows, spacing

## 3.8.1

### Patch Changes

- [#305](https://github.com/LightNetDev/LightNet/pull/305) [`0b61c57`](https://github.com/LightNetDev/LightNet/commit/0b61c578d8813cb05d8b91d78dc84755d77e8f1a) Thanks [@smn-cds](https://github.com/smn-cds)! - MediaGallerySection passes all properties to its section component.

## 3.8.0

### Minor Changes

- [#299](https://github.com/LightNetDev/LightNet/pull/299) [`ecaf1f6`](https://github.com/LightNetDev/LightNet/commit/ecaf1f698231c3e4eec700ca07cb78d1dbf4378c) Thanks [@smn-cds](https://github.com/smn-cds)! - Added a new `titleHref` prop to the `Section` component.

  This enables section titles to act as anchors, allowing navigation to dedicated pages for expanded content. Useful for situations where content previews need to link to full listings.

- [#297](https://github.com/LightNetDev/LightNet/pull/297) [`537f6e5`](https://github.com/LightNetDev/LightNet/commit/537f6e50c8bbf7d9a22a17773acddf79fbd11c21) Thanks [@smn-cds](https://github.com/smn-cds)! - Add /api/versions.json endpoint to return the LightNet version.

- [#299](https://github.com/LightNetDev/LightNet/pull/299) [`ecaf1f6`](https://github.com/LightNetDev/LightNet/commit/ecaf1f698231c3e4eec700ca07cb78d1dbf4378c) Thanks [@smn-cds](https://github.com/smn-cds)! - Added filter parameters (`type`, `language`, `search`) to `searchPagePath` function.

- [#298](https://github.com/LightNetDev/LightNet/pull/298) [`b5c3c7a`](https://github.com/LightNetDev/LightNet/commit/b5c3c7a6637b9973acdbd34af3db1de5ed01c9f5) Thanks [@smn-cds](https://github.com/smn-cds)! - Remove client router

  We have been relying on [Astro's ClientRouter](https://docs.astro.build/en/reference/modules/astro-transitions/#clientrouter-) for
  view transitions between different pages.
  With this release we remove the use of ClientRouter and switch to the browser built-in [ViewTransitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API).

- [#299](https://github.com/LightNetDev/LightNet/pull/299) [`ecaf1f6`](https://github.com/LightNetDev/LightNet/commit/ecaf1f698231c3e4eec700ca07cb78d1dbf4378c) Thanks [@smn-cds](https://github.com/smn-cds)! - ⚠️ Added new translations
  - ln.previous: "Previous"
  - ln.next: "Next"

- [#299](https://github.com/LightNetDev/LightNet/pull/299) [`ecaf1f6`](https://github.com/LightNetDev/LightNet/commit/ecaf1f698231c3e4eec700ca07cb78d1dbf4378c) Thanks [@smn-cds](https://github.com/smn-cds)! - Improved CategorySection
  - added `carousel` layout
  - replaced `image-grid` layout with `grid`
  - ⚠️ removed `button-grid`
  - ⚠️ changed the default layout from `button-grid` to `carousel`

### Patch Changes

- [#299](https://github.com/LightNetDev/LightNet/pull/299) [`ecaf1f6`](https://github.com/LightNetDev/LightNet/commit/ecaf1f698231c3e4eec700ca07cb78d1dbf4378c) Thanks [@smn-cds](https://github.com/smn-cds)! - ⚠️ Removed `disableHorizontalPadding` property from Section component.

- [#299](https://github.com/LightNetDev/LightNet/pull/299) [`ecaf1f6`](https://github.com/LightNetDev/LightNet/commit/ecaf1f698231c3e4eec700ca07cb78d1dbf4378c) Thanks [@smn-cds](https://github.com/smn-cds)! - Accessibility improvements
  - set `role=search` for SearchInput component
  - set aria-label for Section component

## 3.7.0

### Minor Changes

- [#288](https://github.com/LightNetDev/LightNet/pull/288) [`008553f`](https://github.com/LightNetDev/LightNet/commit/008553f7c016931b617ba2c632e0b473e32bad8d) Thanks [@smn-cds](https://github.com/smn-cds)! - Improves support for media items with more than one audio file
  - Audio details page shows embedded player for each mp3 inside the media item's content array
  - Audio player stops playing a mp3 when the next is started
  - Audio player resumes with next mp3 when one mp3 ends

### Patch Changes

- [#288](https://github.com/LightNetDev/LightNet/pull/288) [`008553f`](https://github.com/LightNetDev/LightNet/commit/008553f7c016931b617ba2c632e0b473e32bad8d) Thanks [@smn-cds](https://github.com/smn-cds)! - Reorganized dependencies

  If you are using npm as the package manager, you can remove these
  dependencies from your `package.json`.
  - sharp
  - @astrojs/react
  - @astrojs/tailwind

- [#288](https://github.com/LightNetDev/LightNet/pull/288) [`008553f`](https://github.com/LightNetDev/LightNet/commit/008553f7c016931b617ba2c632e0b473e32bad8d) Thanks [@smn-cds](https://github.com/smn-cds)! - ‼️ Breaking changes on experimental custom details page components
  - Design of `ShareButton` has changed from a gray button to a underlined text
  - `MainDetailsSection` now already contains the `ShareButton`

## 3.6.1

### Patch Changes

- [#286](https://github.com/LightNetDev/LightNet/pull/286) [`4c3b137`](https://github.com/LightNetDev/LightNet/commit/4c3b13762357d63f486261ba8eb8202e666dfb55) Thanks [@NorthernMoodler](https://github.com/NorthernMoodler)! - Refine de, ru and uk language strings

## 3.6.0

### Minor Changes

- [#280](https://github.com/LightNetDev/LightNet/pull/280) [`b7a9fea`](https://github.com/LightNetDev/LightNet/commit/b7a9fea1b599458838ae96866ee0910f93b6f56e) Thanks [@smn-cds](https://github.com/smn-cds)! - Feature: Category Image Grid Enhancement
  - Introduced an optional `image` property for categories, allowing for enhanced visual representation.
  - Updated the `CategorySection` component to support the display of category images.
  - To utilize this feature, set the `layout` attribute to `image-grid`, enabling a visually appealing grid layout for category images.

- [#275](https://github.com/LightNetDev/LightNet/pull/275) [`d4bc7d4`](https://github.com/LightNetDev/LightNet/commit/d4bc7d4888b1282d9809e2451f7d867961d2dc07) Thanks [@sayedtenkanen](https://github.com/sayedtenkanen)! - Add Finnish translation

- [#281](https://github.com/LightNetDev/LightNet/pull/281) [`ed115b6`](https://github.com/LightNetDev/LightNet/commit/ed115b6a515cb22dfbf644103025c5ceb06cef1d) Thanks [@ajjn](https://github.com/ajjn)! - Add translation files for Arabic, Chinese, French, Spanish, Hindi, Bengali, and Portuguese

- [#280](https://github.com/LightNetDev/LightNet/pull/280) [`b7a9fea`](https://github.com/LightNetDev/LightNet/commit/b7a9fea1b599458838ae96866ee0910f93b6f56e) Thanks [@smn-cds](https://github.com/smn-cds)! - Improve MarkdownPage
  - add rounded corners for images for more consistency with other images on LightNet
  - add `className` property to apply your own classes to the component

- [#280](https://github.com/LightNetDev/LightNet/pull/280) [`b7a9fea`](https://github.com/LightNetDev/LightNet/commit/b7a9fea1b599458838ae96866ee0910f93b6f56e) Thanks [@smn-cds](https://github.com/smn-cds)! - Add reusable SearchInput component

### Patch Changes

- [#280](https://github.com/LightNetDev/LightNet/pull/280) [`b7a9fea`](https://github.com/LightNetDev/LightNet/commit/b7a9fea1b599458838ae96866ee0910f93b6f56e) Thanks [@smn-cds](https://github.com/smn-cds)! - Improve text wrap behavior for titles by setting `text-wrap:balance`

- [#280](https://github.com/LightNetDev/LightNet/pull/280) [`b7a9fea`](https://github.com/LightNetDev/LightNet/commit/b7a9fea1b599458838ae96866ee0910f93b6f56e) Thanks [@smn-cds](https://github.com/smn-cds)! - Update translations: Remove ellipsis from search placeholder

## 3.5.0

### Minor Changes

- [#273](https://github.com/LightNetDev/LightNet/pull/273) [`5b0b24f`](https://github.com/LightNetDev/LightNet/commit/5b0b24f58a6b8df8a3bc7dc66b751981f4e0498e) Thanks [@smn-cds](https://github.com/smn-cds)! - Add `disableHorizontalPadding` option to `Section` component.

- [#273](https://github.com/LightNetDev/LightNet/pull/273) [`5b0b24f`](https://github.com/LightNetDev/LightNet/commit/5b0b24f58a6b8df8a3bc7dc66b751981f4e0498e) Thanks [@smn-cds](https://github.com/smn-cds)! - Add lightnet config option `searchPage.hideHeaderSearchIcon`

  Set to true, this will remove the search magnifier icon from the header bar. For example this option can
  be useful if a site directly provides the search on the homepage.

- [#273](https://github.com/LightNetDev/LightNet/pull/273) [`5b0b24f`](https://github.com/LightNetDev/LightNet/commit/5b0b24f58a6b8df8a3bc7dc66b751981f4e0498e) Thanks [@smn-cds](https://github.com/smn-cds)! - Implement infinite scroll for search results.

- [#273](https://github.com/LightNetDev/LightNet/pull/273) [`5b0b24f`](https://github.com/LightNetDev/LightNet/commit/5b0b24f58a6b8df8a3bc7dc66b751981f4e0498e) Thanks [@smn-cds](https://github.com/smn-cds)! - Add `SearchSection` component.

  Add the search to your homepage as simple as:

  ```astro
  ---
  import { Page, SearchSection } from "lightnet/components"
  ---

  <Page>
    <SearchSection />
  </Page>
  ```

- [#273](https://github.com/LightNetDev/LightNet/pull/273) [`5b0b24f`](https://github.com/LightNetDev/LightNet/commit/5b0b24f58a6b8df8a3bc7dc66b751981f4e0498e) Thanks [@smn-cds](https://github.com/smn-cds)! - Add optional search input to `HeroSection`.

  Enable it by setting the HeroSection's `showSearch` property to `true`.
  By default `showSearch` is set to `false`.

- [#273](https://github.com/LightNetDev/LightNet/pull/273) [`5b0b24f`](https://github.com/LightNetDev/LightNet/commit/5b0b24f58a6b8df8a3bc7dc66b751981f4e0498e) Thanks [@smn-cds](https://github.com/smn-cds)! - Add fields to search index

  The search text input also searches language, type and categories of a media item in the current site language.

  Pro tip: Search for "theology | book" to find theology books. The [extended search syntax](https://www.fusejs.io/examples.html#extended-search) can do even more...

- [#273](https://github.com/LightNetDev/LightNet/pull/273) [`5b0b24f`](https://github.com/LightNetDev/LightNet/commit/5b0b24f58a6b8df8a3bc7dc66b751981f4e0498e) Thanks [@smn-cds](https://github.com/smn-cds)! - Update Translations
  - remove `ln.search.more-results`. Because search now uses infinite scroll there is no need for this button label anymore 🎉.
  - change value of `ln.search.placeholder` from "Search by title, author or description..." to "Search media...". Search now also searches on categories, type, language and id of a media item.

## 3.4.6

### Patch Changes

- [#271](https://github.com/LightNetDev/LightNet/pull/271) [`1ad0515`](https://github.com/LightNetDev/LightNet/commit/1ad051587cdf68c34a919f414ad2b5c15ffd273e) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix markdown sanitation for search result descriptions.

## 3.4.5

### Patch Changes

- [#266](https://github.com/LightNetDev/LightNet/pull/266) [`4aff54c`](https://github.com/LightNetDev/LightNet/commit/4aff54c7bdd9f9cef26006950cfe7222685fba6c) Thanks [@smn-cds](https://github.com/smn-cds)! - Improve build performance of details pages.

## 3.4.4

### Patch Changes

- [#263](https://github.com/LightNetDev/LightNet/pull/263) [`a0d6dc5`](https://github.com/LightNetDev/LightNet/commit/a0d6dc5750284fc26fe3e85497589376b44c3cce) Thanks [@smn-cds](https://github.com/smn-cds)! - Fixes error when all categories are removed through the Admin UI.

## 3.4.3

### Patch Changes

- [#259](https://github.com/LightNetDev/LightNet/pull/259) [`7e61913`](https://github.com/LightNetDev/LightNet/commit/7e61913cf49863807c25cfdb379a878e47642b03) Thanks [@smn-cds](https://github.com/smn-cds)! - Change language selector icon from "scripts" to "web" icon.

- [#259](https://github.com/LightNetDev/LightNet/pull/259) [`7e61913`](https://github.com/LightNetDev/LightNet/commit/7e61913cf49863807c25cfdb379a878e47642b03) Thanks [@smn-cds](https://github.com/smn-cds)! - Change icon of share button, make it consistent with open button.

## 3.4.2

### Patch Changes

- [#256](https://github.com/LightNetDev/LightNet/pull/256) [`3c005c1`](https://github.com/LightNetDev/LightNet/commit/3c005c10ed55061f00f7d9c74e03be879bd5bb85) Thanks [@smn-cds](https://github.com/smn-cds)! - Improve error messages.

## 3.4.1

### Patch Changes

- [#254](https://github.com/LightNetDev/LightNet/pull/254) [`46c0f7c`](https://github.com/LightNetDev/LightNet/commit/46c0f7c693a46a7a2e06e72c4a333368aa8f7485) Thanks [@smn-cds](https://github.com/smn-cds)! - Improve responsive image variants:
  - Improve image quality on search result items
  - Limit the size of the media list image
  - Streamline details page cover image variants
  - Streamline gallery image variants

## 3.4.0

### Minor Changes

- [#252](https://github.com/LightNetDev/LightNet/pull/252) [`9573e88`](https://github.com/LightNetDev/LightNet/commit/9573e88515f66ade87cb187b59abba498527c693) Thanks [@smn-cds](https://github.com/smn-cds)! - Add config logo option `replacesTitle`. This will hide the title from the header bar.

## 3.3.0

### Minor Changes

- [#250](https://github.com/LightNetDev/LightNet/pull/250) [`bc728aa`](https://github.com/LightNetDev/LightNet/commit/bc728aae93cdba4383167488536e5c6ab3654523) Thanks [@smn-cds](https://github.com/smn-cds)! - Introduce DetailsPage wrapper component

  ‼️ BREAKING CHANGE on experimental custom details page API.

  With this change all custom details pages need to be wrapped by
  a `DetailsPage` component. This component is exported by `@lightnet/experimental-details-page`.
  Previously custom details pages were automatically wrapped by LightNet.

  This is how to create a custom details page:

  ```astro
  ---
  import { DetailsPage } from "@lightNet/experimental-details-page"
  type Props = {
    mediaId
  }
  ---

  <DetailsPage mediaId={Astro.props.mediaId}>
    {/* Your custom details page components go here */}
  </DetailsPage>
  ```

## 3.2.0

### Minor Changes

- [#246](https://github.com/LightNetDev/LightNet/pull/246) [`7c59151`](https://github.com/LightNetDev/LightNet/commit/7c59151a0d2eb698eff9891d0ba780ab29a6efe5) Thanks [@smn-cds](https://github.com/smn-cds)! - Add config option to set a footer component.

## 3.1.2

### Patch Changes

- [#247](https://github.com/LightNetDev/LightNet/pull/247) [`6f926f7`](https://github.com/LightNetDev/LightNet/commit/6f926f7c51753907154c70ad6bcb335813f8829f) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix invalid i18n config passed to Astro.

## 3.1.1

### Patch Changes

- [#243](https://github.com/LightNetDev/LightNet/pull/243) [`735e984`](https://github.com/LightNetDev/LightNet/commit/735e984ee00e67bc0d326e4e67efd45cf10b73e0) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix open button label for websites

  Before website links e.g. https://wikipedia.org showed a "Download" button on the details page.
  With this fix they show a "Open" button.

## 3.1.0

### Minor Changes

- [#238](https://github.com/LightNetDev/LightNet/pull/238) [`3f1cdbc`](https://github.com/LightNetDev/LightNet/commit/3f1cdbcbf83d20bec83a4c6d3bf1b97ec76e72ee) Thanks [@smn-cds](https://github.com/smn-cds)! - Add Audio details page.

### Patch Changes

- [#238](https://github.com/LightNetDev/LightNet/pull/238) [`3f1cdbc`](https://github.com/LightNetDev/LightNet/commit/3f1cdbcbf83d20bec83a4c6d3bf1b97ec76e72ee) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies.

## 3.0.1

### Patch Changes

- [#236](https://github.com/LightNetDev/LightNet/pull/236) [`91776f2`](https://github.com/LightNetDev/LightNet/commit/91776f2998a5a98568b6d96815eeed44c03e0df5) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix details components export.

## 3.0.0

### Major Changes

- [#234](https://github.com/LightNetDev/LightNet/pull/234) [`1cb0dc0`](https://github.com/LightNetDev/LightNet/commit/1cb0dc0ef2d7a3ecb5d2a37a36f2f2e8fa97a756) Thanks [@smn-cds](https://github.com/smn-cds)! - Renames custom details pages prop `slug` to `mediaId`.

- [#234](https://github.com/LightNetDev/LightNet/pull/234) [`1cb0dc0`](https://github.com/LightNetDev/LightNet/commit/1cb0dc0ef2d7a3ecb5d2a37a36f2f2e8fa97a756) Thanks [@smn-cds](https://github.com/smn-cds)! - Streamline handling of components. Make sure all components including a section are suffixed with `Section`.
  - Removes `Gallery` export
  - Adds `MediaGallerySection` that includes the section component
  - Renames `Hero` to `HeroSection`
  - Renames `CategoriesOverview` to `CategoriesSection`
  - Renames `MediaItemList` to `MediaList`

- [#234](https://github.com/LightNetDev/LightNet/pull/234) [`1cb0dc0`](https://github.com/LightNetDev/LightNet/commit/1cb0dc0ef2d7a3ecb5d2a37a36f2f2e8fa97a756) Thanks [@smn-cds](https://github.com/smn-cds)! - Improve Section
  - rename maxWidth values: `full` => `wide`, `prose` => `narrow`
  - add marginTop settings: `none`, `sm`, `lg`

### Minor Changes

- [#234](https://github.com/LightNetDev/LightNet/pull/234) [`1cb0dc0`](https://github.com/LightNetDev/LightNet/commit/1cb0dc0ef2d7a3ecb5d2a37a36f2f2e8fa97a756) Thanks [@smn-cds](https://github.com/smn-cds)! - Exports experimental details page components

- [#234](https://github.com/LightNetDev/LightNet/pull/234) [`1cb0dc0`](https://github.com/LightNetDev/LightNet/commit/1cb0dc0ef2d7a3ecb5d2a37a36f2f2e8fa97a756) Thanks [@smn-cds](https://github.com/smn-cds)! - Accept undefined media items on Gallery and List component.

- [#234](https://github.com/LightNetDev/LightNet/pull/234) [`1cb0dc0`](https://github.com/LightNetDev/LightNet/commit/1cb0dc0ef2d7a3ecb5d2a37a36f2f2e8fa97a756) Thanks [@smn-cds](https://github.com/smn-cds)! - Add VideoPlayer component

- [#234](https://github.com/LightNetDev/LightNet/pull/234) [`1cb0dc0`](https://github.com/LightNetDev/LightNet/commit/1cb0dc0ef2d7a3ecb5d2a37a36f2f2e8fa97a756) Thanks [@smn-cds](https://github.com/smn-cds)! - Add support for custom head components.

## 2.18.2

### Patch Changes

- [#232](https://github.com/LightNetDev/LightNet/pull/232) [`1ab5c4e`](https://github.com/LightNetDev/LightNet/commit/1ab5c4ea5d081d05f99f9e668e05e8cfd23a890d) Thanks [@smn-cds](https://github.com/smn-cds)! - Simplify plural rules.

## 2.18.1

### Patch Changes

- [#230](https://github.com/LightNetDev/LightNet/pull/230) [`afab19a`](https://github.com/LightNetDev/LightNet/commit/afab19a4aa365958289c99805bdf94c6bca978d3) Thanks [@smn-cds](https://github.com/smn-cds)! - Register uk and ru translations.

## 2.18.0

### Minor Changes

- [#228](https://github.com/LightNetDev/LightNet/pull/228) [`b3bb5cc`](https://github.com/LightNetDev/LightNet/commit/b3bb5cc97a4f14ccb46c68f9dcdbe73d74563452) Thanks [@smn-cds](https://github.com/smn-cds)! - Add builtin languages
  - Russian
  - Ukrainian

## 2.17.3

### Patch Changes

- [#226](https://github.com/LightNetDev/LightNet/pull/226) [`8983023`](https://github.com/LightNetDev/LightNet/commit/898302310969a3cd255441241c112f4a8f360789) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies.

## 2.17.2

### Patch Changes

- [#224](https://github.com/LightNetDev/LightNet/pull/224) [`bb11b47`](https://github.com/LightNetDev/LightNet/commit/bb11b47ec257208938d7cac8416ef95b9539d5a8) Thanks [@smn-cds](https://github.com/smn-cds)! - Revert Tailwind CSS back to v3.

## 2.17.1

### Patch Changes

- [#222](https://github.com/LightNetDev/LightNet/pull/222) [`00dd8e9`](https://github.com/LightNetDev/LightNet/commit/00dd8e95a80cdda53c52077ff4caa9c9f6b3b523) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix contrast of more results button.

## 2.17.0

### Minor Changes

- [#220](https://github.com/LightNetDev/LightNet/pull/220) [`e10c96f`](https://github.com/LightNetDev/LightNet/commit/e10c96fb850db6d043c9bc0c929170c271979492) Thanks [@smn-cds](https://github.com/smn-cds)! - Update Tailwind CSS to v4
  - updates `tailwindcss` dependency to version ^4.
  - `@astro/tailwindcss` dependency has been replaced with `@tailwindcss/vite`
  - removes the use of `tailwind.config.js` inside site projects
  - astro config now supports setting `primaryColor` inside the lightnet integration
  - changes default `primaryColor` from `#E6B15C` (yellow-orange) to `#1E2939` (dark gray)

### Patch Changes

- [#220](https://github.com/LightNetDev/LightNet/pull/220) [`e10c96f`](https://github.com/LightNetDev/LightNet/commit/e10c96fb850db6d043c9bc0c929170c271979492) Thanks [@smn-cds](https://github.com/smn-cds)! - Renames UI language to site language.

## 2.16.3

### Patch Changes

- [#217](https://github.com/LightNetDev/LightNet/pull/217) [`c490b1f`](https://github.com/LightNetDev/LightNet/commit/c490b1f0d5d90e0284fba4cf1fe01af5efdf753e) Thanks [@smn-cds](https://github.com/smn-cds)! - Fixed missing translation for de.yml

## 2.16.2

### Patch Changes

- [#215](https://github.com/LightNetDev/LightNet/pull/215) [`6d963a7`](https://github.com/LightNetDev/LightNet/commit/6d963a76df071771bf96a616a4a45103fc068c98) Thanks [@smn-cds](https://github.com/smn-cds)! - Makes translation files imports more static

## 2.16.1

### Patch Changes

- [#213](https://github.com/LightNetDev/LightNet/pull/213) [`d78e4fd`](https://github.com/LightNetDev/LightNet/commit/d78e4fd0c60cef710f57ede45c204ad839ba7f0f) Thanks [@smn-cds](https://github.com/smn-cds)! - Fix loading of built in languages.

## 2.16.0

### Minor Changes

- [#210](https://github.com/LightNetDev/LightNet/pull/210) [`3c89941`](https://github.com/LightNetDev/LightNet/commit/3c89941d98875fd596331b8f97fc6ba0c6ccaca8) Thanks [@smn-cds](https://github.com/smn-cds)! - # Update translation system

  This update introduces major changes on our translation system.

  Changes:
  - Translations are now stored inside `.yml` files.
  - Added i18next as our translation engine
  - Translations now support a flat i18next syntax including (pluralization, contextualization, interpolation)
  - **astro.config.mjs** `language` config has been changed:
    - renamed `isDefaultLocale` to `isDefaultUILanguage`
    - added `isUILanguage` option to set other interface languages. Before this would have been implied by a defined `translations` property.
    - removed `translations` property. Translations are automatically loaded from `src/translations/*.yml` files. Imports can be removed.
    - added `fallbackLanguages` property. Each language can now define a fallback chain.
  - **Astro.locals.i18n.t** Removed `allowFixedStrings` option. We now allow fixed strings by default. `t()` will only fail if a translation key starts with `ln.` or `x.` and cannot be resolved.
  - Added `en` as a fallback language for all translations. This means after all user configured fallbacks LightNet will try resolve the label using the english translations.
  - Changed prefix for user defined translation keys from `custom.` to `x.`.
  - Changed translation keys:
    - `ln.header.a11y.open-main-menu` renamed to `ln.header.open-main-menu`
    - `ln.header.a11y.select-language` renamed to `ln.header.select-language`
    - `ln.common.a11y.external-link` renamed to `ln.external-link`
    - `ln.common.category` renamed to `ln.category_one` (using i18next pluralization)
    - `ln.common.categories` renamed to `ln.category_other` (using i18next pluralization)
    - `ln.common.language` renamed to `ln.language_one` (using i18next pluralization)
    - `ln.common.languages` renamed to `ln.language_other` (using i18next pluralization)
    - `ln.common.type` renamed to `ln.type_one` (using i18next pluralization)

## 2.15.6

### Patch Changes

- [#200](https://github.com/LightNetDev/LightNet/pull/200) [`1cfec1b`](https://github.com/LightNetDev/LightNet/commit/1cfec1b0a0605541879fae86985daaa589a69c2a) Thanks [@smn-cds](https://github.com/si-fab)! - Rename content `name` property to content `label` property.
  Support translations keys as well.

## 2.15.5

### Patch Changes

- [#197](https://github.com/LightNetDev/LightNet/pull/197) [`71fbffc`](https://github.com/LightNetDev/LightNet/commit/71fbffcd9cbe5224ea7ee66a7a7b05e6ecb39d62) Thanks [@smn-cds](https://github.com/si-fab)! - Update dependencies.

## 2.15.4

### Patch Changes

- [#194](https://github.com/LightNetDev/LightNet/pull/194) [`3122a50`](https://github.com/LightNetDev/LightNet/commit/3122a50654b335c84033add33e036ff81e1bdc16) Thanks [@smn-cds](https://github.com/si-fab)! - Change header background color to be pure white.

## 2.15.3

### Patch Changes

- [#192](https://github.com/LightNetDev/LightNet/pull/192) [`986b2a3`](https://github.com/LightNetDev/LightNet/commit/986b2a37b7f3aa829708cc0e2ab8d15229b6bdbf) Thanks [@smn-cds](https://github.com/si-fab)! - Update dependencies.

- [#192](https://github.com/LightNetDev/LightNet/pull/192) [`986b2a3`](https://github.com/LightNetDev/LightNet/commit/986b2a37b7f3aa829708cc0e2ab8d15229b6bdbf) Thanks [@smn-cds](https://github.com/si-fab)! - Make details page main buttons more consistent.

## 2.15.2

### Patch Changes

- [#189](https://github.com/LightNetDev/lightnet/pull/189) [`1e4458a`](https://github.com/LightNetDev/lightnet/commit/1e4458a000684273337b7f9705c0e59fd98b36d2) Thanks [@smn-cds](https://github.com/si-fab)! - Rename "LightNet Library" to "LightNet"

## 2.15.1

### Patch Changes

- [#185](https://github.com/LightNetDev/lightnet/pull/185) [`c04b9eb`](https://github.com/LightNetDev/lightnet/commit/c04b9ebb263aaab89d6d4a79862a7b0eb6dfcf33) Thanks [@smn-cds](https://github.com/si-fab)! - Fix missing logo was failing the build.

## 2.15.0

### Minor Changes

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Makes logo config optional.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Rename `Section` component properties
  - change property name `width` to `maxWidth`
  - change property value `content` to `prose`

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Add config option to change the size of the header logo.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Improve validation of label properties.

  This adds more validation to `label` properties. They all support fixed strings. Currently we are not able to identify if a label value is a translation key or a fixed string. With this release, labels that start with `custom.` or `ln.` prefix will be treated as translation keys. They will fail the build if no translation is found.

  Prefixing custom translation strings with `custom.` is non mandatory but recommended as it improves validation.

  This is changed:
  - rename translate parameter `fallbackToKey` to `allowFixedStrings`.
  - change behavior of the translate function. If `allowFixedStrings` is set to `true`, return the translation key if no translation is found. But fail if the key starts with `custom.` or `ln.` prefix.
  - change example to reflect the new convention of prefixing custom translation keys with `custom.`.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Implement `landscape` layout for Gallery component.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Add Right-to-Left support

### Patch Changes

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Remove unused `withoutDefaultTopMargin` option from Section Component.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Make Icon `className` a required property.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Adds option to flip an icon.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Improves error message for missing translations.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Remove `lang` property from Section component.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Improve visibility of Primary Button on Hightlight Section

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Require `ariaLabel` param on icons.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Support fixed strings for category labels.

- [#183](https://github.com/LightNetDev/lightnet/pull/183) [`9c0bb8d`](https://github.com/LightNetDev/lightnet/commit/9c0bb8d2508f8bfbb18dd224a36e7f5d75f89268) Thanks [@smn-cds](https://github.com/si-fab)! - Support fixed strings for media types.

## 2.14.2

### Patch Changes

- [#181](https://github.com/LightNetDev/lightnet/pull/181) [`d5ab239`](https://github.com/LightNetDev/lightnet/commit/d5ab239ae4ebae45d50c40c47c62e7891d316585) Thanks [@smn-cds](https://github.com/si-fab)! - Rename HightlightSection link.label to link.text.

- [#181](https://github.com/LightNetDev/lightnet/pull/181) [`d5ab239`](https://github.com/LightNetDev/lightnet/commit/d5ab239ae4ebae45d50c40c47c62e7891d316585) Thanks [@smn-cds](https://github.com/si-fab)! - Change language 'name' to be a 'label' that can be translated.

## 2.14.1

### Patch Changes

- [#180](https://github.com/LightNetDev/lightnet/pull/180) [`fcf7414`](https://github.com/LightNetDev/lightnet/commit/fcf741427c247c09412e58a3e255294f7b0e69cd) Thanks [@smn-cds](https://github.com/si-fab)! - Rename media-type detailsPage.type to detailPage.layout

- [#178](https://github.com/LightNetDev/lightnet/pull/178) [`71bf2cf`](https://github.com/LightNetDev/lightnet/commit/71bf2cf92450c74c1521dd235e2c87bf827c9cc6) Thanks [@smn-cds](https://github.com/si-fab)! - Breaking Change: Renames media-collection `name` property to `label`.

## 2.14.0

### Minor Changes

- [#176](https://github.com/LightNetDev/lightnet/pull/176) [`6b4a664`](https://github.com/LightNetDev/lightnet/commit/6b4a66490079b0688577e6052ab9d7f2d0686170) Thanks [@smn-cds](https://github.com/si-fab)! - Rename `ImageSection` to `HighlightSection`

- [#176](https://github.com/LightNetDev/lightnet/pull/176) [`6b4a664`](https://github.com/LightNetDev/lightnet/commit/6b4a66490079b0688577e6052ab9d7f2d0686170) Thanks [@smn-cds](https://github.com/si-fab)! - Breaking Change: Changes how translations are used.

  Previously you would do something like this:

  ```js
  const t = useTranslate(Astro.currentLocale)

  const translatedString = t("key")
  ```

  Now you do this:

  ```js
  const translatedString = Astro.locals.i18n.t("key")
  ```

- [#176](https://github.com/LightNetDev/lightnet/pull/176) [`6b4a664`](https://github.com/LightNetDev/lightnet/commit/6b4a66490079b0688577e6052ab9d7f2d0686170) Thanks [@smn-cds](https://github.com/si-fab)! - Extend Astro.locals.i18n object

  Provide:
  - `defaultLocale`
  - `currentLocale`
  - `locales`

### Patch Changes

- [#176](https://github.com/LightNetDev/lightnet/pull/176) [`6b4a664`](https://github.com/LightNetDev/lightnet/commit/6b4a66490079b0688577e6052ab9d7f2d0686170) Thanks [@smn-cds](https://github.com/si-fab)! - Renamed default images folder from `\_images` to `images`.

  To update your project, rename the folder `src/\_images` to `src/images`.
  Also update all image paths inside your media content files.

  Alternatively, you can keep the old name `_images`. In this case, you need to set the `imagesFolder` config option in your `astro.config.mjs` file to `_images`.

## 2.13.0

### Minor Changes

- [#174](https://github.com/LightNetDev/lightnet/pull/174) [`bb011bf`](https://github.com/LightNetDev/lightnet/commit/bb011bfef8c2d7745e3c3417f7f6ef608867e184) Thanks [@smn-cds](https://github.com/si-fab)! - Update Astro to version 5.

  Fix your project by doing this:
  - move `/src/content/config.ts` to `/src/content.config.ts`.
  - update tsconfig.json to match the following:

  ```json
  {
    "extends": "astro/tsconfigs/strict",
    "include": [".astro/types.d.ts", "**/*"],
    "exclude": ["dist"]
  }
  ```

  - remove `src/env.d.ts`
  - add `// @ts-check` on top of `astro.config.mjs`

### Patch Changes

- [#174](https://github.com/LightNetDev/lightnet/pull/174) [`bb011bf`](https://github.com/LightNetDev/lightnet/commit/bb011bfef8c2d7745e3c3417f7f6ef608867e184) Thanks [@smn-cds](https://github.com/si-fab)! - Improve typings of `Hero` component.

## 2.12.1

### Patch Changes

- [#166](https://github.com/LightNetDev/lightnet/pull/166) [`41f92d3`](https://github.com/LightNetDev/lightnet/commit/41f92d3c21447623fd0545933087dbbcb790fb09) Thanks [@smn-cds](https://github.com/si-fab)! - Allow fixed strings for main menu items.

- [#166](https://github.com/LightNetDev/lightnet/pull/166) [`41f92d3`](https://github.com/LightNetDev/lightnet/commit/41f92d3c21447623fd0545933087dbbcb790fb09) Thanks [@smn-cds](https://github.com/si-fab)! - Automatically infer `isExternal` for main menu items.

## 2.12.0

### Minor Changes

- [#162](https://github.com/LightNetDev/lightnet/pull/162) [`c6aea9a`](https://github.com/LightNetDev/lightnet/commit/c6aea9acb836024da9f7bf5a8e474dfbf9aaec73) Thanks [@smn-cds](https://github.com/si-fab)! - Adds `internalDomains` config option. To include domains that should not show as external e.g. for a large file server.

### Patch Changes

- [#162](https://github.com/LightNetDev/lightnet/pull/162) [`c6aea9a`](https://github.com/LightNetDev/lightnet/commit/c6aea9acb836024da9f7bf5a8e474dfbf9aaec73) Thanks [@smn-cds](https://github.com/si-fab)! - Removes unused config openAction label for video details page.

## 2.11.3

### Patch Changes

- [#158](https://github.com/LightNetDev/lightnet/pull/158) [`c7e752d`](https://github.com/LightNetDev/lightnet/commit/c7e752d0af37d3b8d70cfc4fba14e767537aec9e) Thanks [@smn-cds](https://github.com/si-fab)! - Simplify config format.

  This changes the structure of the language config. `locales`, `defaultLocale`, `translations` have been moved into
  the `languages` array.

  The redirecting `index.astro` on root level can now be removed.

## 2.11.2

### Patch Changes

- [#147](https://github.com/LightNetDev/lightnet/pull/147) [`4e4b6e3`](https://github.com/LightNetDev/lightnet/commit/4e4b6e356400ce548e014ee824e87845651bc9f8) Thanks [@smn-cds](https://github.com/si-fab)! - Improved details page layout/behavior.

## 2.11.1

### Patch Changes

- [#141](https://github.com/LightNetDev/lightnet/pull/141) [`cd1a9a1`](https://github.com/LightNetDev/lightnet/commit/cd1a9a1fc7f85a503207d333c7cb0b17825782ef) Thanks [@smn-cds](https://github.com/si-fab)! - Fixes missing download attribute in content section.

## 2.11.0

### Minor Changes

- [#135](https://github.com/LightNetDev/lightnet/pull/135) [`f67143d`](https://github.com/LightNetDev/lightnet/commit/f67143d500dc81760b740c4f27d04ad5f41d240f) Thanks [@smn-cds](https://github.com/si-fab)! - Improve details page design. Allow for any number of content links on all pages.

### Patch Changes

- [#135](https://github.com/LightNetDev/lightnet/pull/135) [`f67143d`](https://github.com/LightNetDev/lightnet/commit/f67143d500dc81760b740c4f27d04ad5f41d240f) Thanks [@smn-cds](https://github.com/si-fab)! - Restructure media types config.

- [#140](https://github.com/LightNetDev/lightnet/pull/140) [`079dfdc`](https://github.com/LightNetDev/lightnet/commit/079dfdc54c9be4a71f890846ce1e82dd3d98699f) Thanks [@smn-cds](https://github.com/si-fab)! - Cleanup details pages export.

- [#135](https://github.com/LightNetDev/lightnet/pull/135) [`f67143d`](https://github.com/LightNetDev/lightnet/commit/f67143d500dc81760b740c4f27d04ad5f41d240f) Thanks [@smn-cds](https://github.com/si-fab)! - Do not use Array.toSorted function as this is not widely available with nodejs.

## 2.10.1

### Patch Changes

- [#133](https://github.com/LightNetDev/lightnet/pull/133) [`ed8d0f4`](https://github.com/LightNetDev/lightnet/commit/ed8d0f41feb787e6cd36e38b6d4feb3b64053fa9) Thanks [@smn-cds](https://github.com/si-fab)! - Vertically center align search result item content.

## 2.10.0

### Minor Changes

- [#130](https://github.com/LightNetDev/lightnet/pull/130) [`43f3aa2`](https://github.com/LightNetDev/lightnet/commit/43f3aa283f494daaa90708fac196ceaba5393545) Thanks [@smn-cds](https://github.com/si-fab)! - Simplifies astro collection config by introducing a shared `LIGHTNET_COLLECTIONS` object.

## 2.9.8

### Patch Changes

- [#128](https://github.com/LightNetDev/lightnet/pull/128) [`46af0e3`](https://github.com/LightNetDev/lightnet/commit/46af0e3ad00b16f60ad541e3c9d0a36647bf6bcd) Thanks [@smn-cds](https://github.com/si-fab)! - Renames collection `title` to `name`.

- [#128](https://github.com/LightNetDev/lightnet/pull/128) [`46af0e3`](https://github.com/LightNetDev/lightnet/commit/46af0e3ad00b16f60ad541e3c9d0a36647bf6bcd) Thanks [@smn-cds](https://github.com/si-fab)! - Improves search config.

## 2.9.7

### Patch Changes

- [#125](https://github.com/LightNetDev/lightnet/pull/125) [`bf6ea58`](https://github.com/LightNetDev/lightnet/commit/bf6ea58e7bf02e2066e283ced97cc18423777071) Thanks [@smn-cds](https://github.com/si-fab)! - Makes type icons on gallery even bigger.

- [#127](https://github.com/LightNetDev/lightnet/pull/127) [`0adf355`](https://github.com/LightNetDev/lightnet/commit/0adf3555c21bd19120ef8982ca3f5d7e139f433b) Thanks [@smn-cds](https://github.com/si-fab)! - Support rtl text fragments.

## 2.9.6

### Patch Changes

- [#123](https://github.com/LightNetDev/lightnet/pull/123) [`a45a6dd`](https://github.com/LightNetDev/lightnet/commit/a45a6dd47e88f610ce1c81e943628dc1a073e5a5) Thanks [@smn-cds](https://github.com/si-fab)! - Increases gallery type icon size.

## 2.9.5

### Patch Changes

- [#121](https://github.com/LightNetDev/lightnet/pull/121) [`4c6fed3`](https://github.com/LightNetDev/lightnet/commit/4c6fed36dea2ea26325bc847487860b419e299e0) Thanks [@smn-cds](https://github.com/si-fab)! - Add type indicator on gallery titles.

## 2.9.4

### Patch Changes

- [#118](https://github.com/LightNetDev/lightnet/pull/118) [`7c406a0`](https://github.com/LightNetDev/lightnet/commit/7c406a0c4a555804249951a7a91dee3545b308b8) Thanks [@smn-cds](https://github.com/si-fab)! - Adds more spacing on HomePage + makes it more consistent

- [#118](https://github.com/LightNetDev/lightnet/pull/118) [`7c406a0`](https://github.com/LightNetDev/lightnet/commit/7c406a0c4a555804249951a7a91dee3545b308b8) Thanks [@smn-cds](https://github.com/si-fab)! - Fixes search is resetting the all languages filter on browser back navigation.

- [#118](https://github.com/LightNetDev/lightnet/pull/118) [`7c406a0`](https://github.com/LightNetDev/lightnet/commit/7c406a0c4a555804249951a7a91dee3545b308b8) Thanks [@smn-cds](https://github.com/si-fab)! - Sorts UI language picker alphabetically.

- [#118](https://github.com/LightNetDev/lightnet/pull/118) [`7c406a0`](https://github.com/LightNetDev/lightnet/commit/7c406a0c4a555804249951a7a91dee3545b308b8) Thanks [@smn-cds](https://github.com/si-fab)! - Sorts language, categories, types filter alphabetically

## 2.9.3

### Patch Changes

- [#116](https://github.com/LightNetDev/lightnet/pull/116) [`f913b5c`](https://github.com/LightNetDev/lightnet/commit/f913b5c200fd60333513120c10f76a5ee48336cd) Thanks [@smn-cds](https://github.com/si-fab)! - Hides obsolete metadata and filter for types,categories,languages.

## 2.9.2

### Patch Changes

- [#114](https://github.com/LightNetDev/lightnet/pull/114) [`65acd41`](https://github.com/LightNetDev/lightnet/commit/65acd4154bd791f14d59e3842ad1d4a29774120c) Thanks [@smn-cds](https://github.com/si-fab)! - Adds indicator of currently hovered gallery item.

- [#114](https://github.com/LightNetDev/lightnet/pull/114) [`65acd41`](https://github.com/LightNetDev/lightnet/commit/65acd4154bd791f14d59e3842ad1d4a29774120c) Thanks [@smn-cds](https://github.com/si-fab)! - Changes border radius of gallery items.

- [#114](https://github.com/LightNetDev/lightnet/pull/114) [`65acd41`](https://github.com/LightNetDev/lightnet/commit/65acd4154bd791f14d59e3842ad1d4a29774120c) Thanks [@smn-cds](https://github.com/si-fab)! - Increase title fonts on home screen, make them more consistent.

## 2.9.1

### Patch Changes

- [#112](https://github.com/LightNetDev/lightnet/pull/112) [`47bbd2b`](https://github.com/LightNetDev/lightnet/commit/47bbd2b7c10e6e3f0342109384a8fa7203e3ff2c) Thanks [@smn-cds](https://github.com/si-fab)! - Renames searchPage config option from `filterByUILanguage` to `filterByLocale`.

## 2.9.0

### Minor Changes

- [#110](https://github.com/LightNetDev/lightnet/pull/110) [`eabc739`](https://github.com/LightNetDev/lightnet/commit/eabc739977a33d4921c68ddbe73eca3611a739e0) Thanks [@smn-cds](https://github.com/si-fab)! - Adds option to filter search page by ui language by default.

- [#110](https://github.com/LightNetDev/lightnet/pull/110) [`eabc739`](https://github.com/LightNetDev/lightnet/commit/eabc739977a33d4921c68ddbe73eca3611a739e0) Thanks [@smn-cds](https://github.com/si-fab)! - Adds details page export.

### Patch Changes

- [#110](https://github.com/LightNetDev/lightnet/pull/110) [`eabc739`](https://github.com/LightNetDev/lightnet/commit/eabc739977a33d4921c68ddbe73eca3611a739e0) Thanks [@smn-cds](https://github.com/si-fab)! - Adds additional line for title on gallery view.

## 2.8.0

### Minor Changes

- [#108](https://github.com/LightNetDev/lightnet/pull/108) [`a4fa683`](https://github.com/LightNetDev/lightnet/commit/a4fa68330eb6a677a6e0826b8ba084962c977548) Thanks [@smn-cds](https://github.com/si-fab)! - Adds support for filtering media items by language.

### Patch Changes

- [#108](https://github.com/LightNetDev/lightnet/pull/108) [`a4fa683`](https://github.com/LightNetDev/lightnet/commit/a4fa68330eb6a677a6e0826b8ba084962c977548) Thanks [@smn-cds](https://github.com/si-fab)! - Adds support for translation keys as page titles and logo alts

- [#108](https://github.com/LightNetDev/lightnet/pull/108) [`a4fa683`](https://github.com/LightNetDev/lightnet/commit/a4fa68330eb6a677a6e0826b8ba084962c977548) Thanks [@smn-cds](https://github.com/si-fab)! - Add customization options for Hero and ImageSection.

## 2.7.0

### Minor Changes

- [#102](https://github.com/LightNetDev/lightnet/pull/102) [`61a47b8`](https://github.com/LightNetDev/lightnet/commit/61a47b8562c992b7e7906a2e77bdf015315912e0) Thanks [@smn-cds](https://github.com/si-fab)! - Adds media collections feature.

- [#102](https://github.com/LightNetDev/lightnet/pull/102) [`61a47b8`](https://github.com/LightNetDev/lightnet/commit/61a47b8562c992b7e7906a2e77bdf015315912e0) Thanks [@smn-cds](https://github.com/si-fab)! - Removes sortBy and maxItems on gallery.

- [#106](https://github.com/LightNetDev/lightnet/pull/106) [`3d1d4a3`](https://github.com/LightNetDev/lightnet/commit/3d1d4a3306c25e907810c9ae684d5078ac753213) Thanks [@smn-cds](https://github.com/si-fab)! - Adds custom details pages

- [#102](https://github.com/LightNetDev/lightnet/pull/102) [`61a47b8`](https://github.com/LightNetDev/lightnet/commit/61a47b8562c992b7e7906a2e77bdf015315912e0) Thanks [@smn-cds](https://github.com/si-fab)! - Adds LightNet API layer.

## 2.6.0

### Minor Changes

- [#94](https://github.com/LightNetDev/lightnet/pull/94) [`4b26988`](https://github.com/LightNetDev/lightnet/commit/4b2698865fd70a153dd5f5313f3b4f1c71f34e42) Thanks [@smn-cds](https://github.com/si-fab)! - Removes categories from the core and moves them into a content collection.

## 2.5.1

### Patch Changes

- [#92](https://github.com/LightNetDev/lightnet/pull/92) [`3ea503d`](https://github.com/LightNetDev/lightnet/commit/3ea503d3bee4d6de57f777d470965d880fa12b88) Thanks [@smn-cds](https://github.com/si-fab)! - Use astro:content `reference` for a media item`s `type` attribute.

## 2.5.0

### Minor Changes

- [#81](https://github.com/LightNetDev/lightnet/pull/81) [`3c82584`](https://github.com/LightNetDev/lightnet/commit/3c82584f894b7df04823edde7c8d78c20ce402e6) Thanks [@smn-cds](https://github.com/si-fab)! - Add gallery options: maxItems, sortBy, new layouts

## 2.4.5

### Patch Changes

- [#80](https://github.com/LightNetDev/lightnet/pull/80) [`16e1369`](https://github.com/LightNetDev/lightnet/commit/16e1369a7d65f077a83b3de567aab3c9245b3a35) Thanks [@smn-cds](https://github.com/si-fab)! - Update dependencies

- [#75](https://github.com/LightNetDev/lightnet/pull/75) [`3f9088c`](https://github.com/LightNetDev/lightnet/commit/3f9088cc15f93a0005e9c53f417ec9ee3db69667) Thanks [@smn-cds](https://github.com/si-fab)! - Allows to rewrite root to /[locale] without requiring a trailing slash.

## 2.4.4

### Patch Changes

- [#73](https://github.com/LightNetDev/lightnet/pull/73) [`2576496`](https://github.com/LightNetDev/lightnet/commit/25764969ba354dd4a57ed96cba61b5395b775d45) Thanks [@smn-cds](https://github.com/si-fab)! - Fixes categories filter not beeing translated on search page.

## 2.4.3

### Patch Changes

- [#70](https://github.com/LightNetDev/lightnet/pull/70) [`01ff2fb`](https://github.com/LightNetDev/lightnet/commit/01ff2fb5a9b89ff9296cc597eedd59d99de03974) Thanks [@smn-cds](https://github.com/si-fab)! - Refactoring & dependency updates

## 2.4.2

### Patch Changes

- [#68](https://github.com/LightNetDev/lightnet/pull/68) [`2792858`](https://github.com/LightNetDev/lightnet/commit/2792858d4bb3bc6589f563c86ff6d35ce19a48e7) Thanks [@smn-cds](https://github.com/si-fab)! - Updates external dependencies.

## 2.4.1

### Patch Changes

- [#55](https://github.com/LightNetDev/lightnet/pull/55) [`61b158b`](https://github.com/LightNetDev/lightnet/commit/61b158ba4e3ceccb955f838e1adededfd889cbb0) Thanks [@smn-cds](https://github.com/si-fab)! - Improve header title style.

## 2.4.0

### Minor Changes

- [#53](https://github.com/LightNetDev/lightnet/pull/53) [`b33cb3f`](https://github.com/LightNetDev/lightnet/commit/b33cb3f01aee824b45a7ca362d414dd2b8731073) Thanks [@smn-cds](https://github.com/si-fab)! - Add `document` details page.

## 2.3.3

### Patch Changes

- [#44](https://github.com/LightNetDev/lightnet/pull/44) [`c76d792`](https://github.com/LightNetDev/lightnet/commit/c76d79257efa98e4eaf78ef7aa4e49d4d31b586d) Thanks [@smn-cds](https://github.com/si-fab)! - Fix more results button styling.

- [#46](https://github.com/LightNetDev/lightnet/pull/46) [`e94dfc9`](https://github.com/LightNetDev/lightnet/commit/e94dfc9cbc97b20dbdf9eac25d56e6dec1c97c37) Thanks [@smn-cds](https://github.com/si-fab)! - Fix share button margin was using old `class` prop.

## 2.3.2

### Patch Changes

- [#42](https://github.com/LightNetDev/lightnet/pull/42) [`033b41d`](https://github.com/LightNetDev/lightnet/commit/033b41dacd9d6247dd182099848b23e33482f0a8) Thanks [@smn-cds](https://github.com/si-fab)! - Add keys for categories in result list.

- [#42](https://github.com/LightNetDev/lightnet/pull/42) [`033b41d`](https://github.com/LightNetDev/lightnet/commit/033b41dacd9d6247dd182099848b23e33482f0a8) Thanks [@smn-cds](https://github.com/si-fab)! - Fix search input debounce.

- [#42](https://github.com/LightNetDev/lightnet/pull/42) [`033b41d`](https://github.com/LightNetDev/lightnet/commit/033b41dacd9d6247dd182099848b23e33482f0a8) Thanks [@smn-cds](https://github.com/si-fab)! - Prefetch /api/search.json from all sites.

## 2.3.1

### Patch Changes

- [#40](https://github.com/LightNetDev/lightnet/pull/40) [`016269c`](https://github.com/LightNetDev/lightnet/commit/016269c6532b282551b689e434ff62af4fc31574) Thanks [@smn-cds](https://github.com/si-fab)! - Add `/` to absolute paths for favicons and webmanifest.

- [#40](https://github.com/LightNetDev/lightnet/pull/40) [`016269c`](https://github.com/LightNetDev/lightnet/commit/016269c6532b282551b689e434ff62af4fc31574) Thanks [@smn-cds](https://github.com/si-fab)! - Better support svg logos.

## 2.3.0

### Minor Changes

- [#38](https://github.com/LightNetDev/lightnet/pull/38) [`6b8e9dc`](https://github.com/LightNetDev/lightnet/commit/6b8e9dc997ef3c3cc5d02bbcceb7592d78c4f32d) Thanks [@smn-cds](https://github.com/si-fab)! - Add support for favicons & webmanifest

### Patch Changes

- [#38](https://github.com/LightNetDev/lightnet/pull/38) [`6b8e9dc`](https://github.com/LightNetDev/lightnet/commit/6b8e9dc997ef3c3cc5d02bbcceb7592d78c4f32d) Thanks [@smn-cds](https://github.com/si-fab)! - Rename `class` props to be called `className`. This will make our Astro components more consistent with React components.

## 2.2.0

### Minor Changes

- [#36](https://github.com/LightNetDev/lightnet/pull/36) [`d67316d`](https://github.com/LightNetDev/lightnet/commit/d67316da049dd0477dda901cacefac8a8e7db3cd) Thanks [@smn-cds](https://github.com/si-fab)! - Provide path utils.

## 2.1.0

### Minor Changes

- [#34](https://github.com/LightNetDev/lightnet/pull/34) [`148d75e`](https://github.com/LightNetDev/lightnet/commit/148d75e602fe9b065cc9f984a7650e988baf400f) Thanks [@smn-cds](https://github.com/si-fab)! - Add categories overview component.

### Patch Changes

- [#33](https://github.com/LightNetDev/lightnet/pull/33) [`eb11791`](https://github.com/LightNetDev/lightnet/commit/eb11791d2df3473d788c18876826f6eb0d150ad0) Thanks [@smn-cds](https://github.com/si-fab)! - Remove media query export.

- [#28](https://github.com/LightNetDev/lightnet/pull/28) [`9ef7b82`](https://github.com/LightNetDev/lightnet/commit/9ef7b829484b279433cb2bd993de928dc7d86038) Thanks [@smn-cds](https://github.com/si-fab)! - Preload react when a user visits any page.

- [#32](https://github.com/LightNetDev/lightnet/pull/32) [`66d7f11`](https://github.com/LightNetDev/lightnet/commit/66d7f11ddd93eb9aa84e0d0f56f72a5c52daaa1b) Thanks [@smn-cds](https://github.com/si-fab)! - Hide translations menu when there is only one locale.

- [#30](https://github.com/LightNetDev/lightnet/pull/30) [`55deef9`](https://github.com/LightNetDev/lightnet/commit/55deef90e13048ac08aecd7c3b1799f9d7ed2a65) Thanks [@smn-cds](https://github.com/si-fab)! - Load result images immediatelly when visiting the search page.

## 2.0.22

### Patch Changes

- [#27](https://github.com/LightNetDev/lightnet/pull/27) [`cc2aa25`](https://github.com/LightNetDev/lightnet/commit/cc2aa25d83547091072d9d963804b057bef4c488) Thanks [@smn-cds](https://github.com/si-fab)! - Replace preact with react
