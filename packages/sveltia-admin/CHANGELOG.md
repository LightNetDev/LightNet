# @lightnet/sveltia-admin

## 4.6.1

### Patch Changes

- [#532](https://github.com/LightNetDev/LightNet/pull/532) [`0c9e458`](https://github.com/LightNetDev/LightNet/commit/0c9e458cd0b23f6380070fdf9f723b8234c4bbbc) - Document the `test-repo` backend option, which keeps admin UI changes in the browser for trying the admin UI or running demos.

- [#530](https://github.com/LightNetDev/LightNet/pull/530) [`b60366a`](https://github.com/LightNetDev/LightNet/commit/b60366adc7887cbb93d49150f6437f3a6e83415f) - Keep the admin page out of the sitemap through a `lightnet:sitemap:setup` integration hook; update `lightnet` and `@lightnet/sveltia-admin` together.
- Updated dependencies [[`ffc1923`](https://github.com/LightNetDev/LightNet/commit/ffc1923882f99570363a2a9256e657f34d78d5e8), [`bb71490`](https://github.com/LightNetDev/LightNet/commit/bb71490dae0a832469159ab3c76c2f05e1c7f1e3), [`b60366a`](https://github.com/LightNetDev/LightNet/commit/b60366adc7887cbb93d49150f6437f3a6e83415f), [`27a61a5`](https://github.com/LightNetDev/LightNet/commit/27a61a52e19120848503dfbc42ebc76ad7941fc5)]:
  - lightnet@4.14.2

## 4.6.0

### Minor Changes

- [#514](https://github.com/LightNetDev/LightNet/pull/514) [`99960f2`](https://github.com/LightNetDev/LightNet/commit/99960f27a87b5317e097ffa6dced004666719f36) - Update Sveltia CMS to version 5.

### Patch Changes

- [#514](https://github.com/LightNetDev/LightNet/pull/514) [`99960f2`](https://github.com/LightNetDev/LightNet/commit/99960f27a87b5317e097ffa6dced004666719f36) - Update dependencies.

- [#514](https://github.com/LightNetDev/LightNet/pull/514) [`99960f2`](https://github.com/LightNetDev/LightNet/commit/99960f27a87b5317e097ffa6dced004666719f36) - File and image fields only offer their own folder when selecting existing files, so Content Administrators can't pick a site asset by mistake.

- [#514](https://github.com/LightNetDev/LightNet/pull/514) [`99960f2`](https://github.com/LightNetDev/LightNet/commit/99960f27a87b5317e097ffa6dced004666719f36) - Fix `experimental.showSlugField: false` not hiding the Slug editor. Slugs of saved entries can no longer be renamed in the Slug panel, because renaming changes URLs and breaks references.
- Updated dependencies [[`99960f2`](https://github.com/LightNetDev/LightNet/commit/99960f27a87b5317e097ffa6dced004666719f36)]:
  - lightnet@4.14.1

## 4.5.0

### Minor Changes

- [#496](https://github.com/LightNetDev/LightNet/pull/496) [`95b0dd5`](https://github.com/LightNetDev/LightNet/commit/95b0dd520c5062c0bf6d70b97e684e8b133939c7) - The GitHub backend's `baseUrl` now defaults to `<site origin>/_auth`, where `@lightnet/sveltia-github-auth` serves sign-in when it runs in the site's own Worker. Sites with a separate authenticator keep setting `baseUrl`. Before, an unset `baseUrl` used Sveltia CMS's default, Netlify's authentication service at `https://api.netlify.com`; sites that rely on it must now set `baseUrl: "https://api.netlify.com"`.

## 4.4.4

### Patch Changes

- [#488](https://github.com/LightNetDev/LightNet/pull/488) [`0579eaf`](https://github.com/LightNetDev/LightNet/commit/0579eafa34b8b61434f0db601ca10a6aed4d1e34) - Update dependencies.
- Updated dependencies [[`0579eaf`](https://github.com/LightNetDev/LightNet/commit/0579eafa34b8b61434f0db601ca10a6aed4d1e34), [`0579eaf`](https://github.com/LightNetDev/LightNet/commit/0579eafa34b8b61434f0db601ca10a6aed4d1e34)]:
  - lightnet@4.12.0

## 4.4.3

### Patch Changes

- [#486](https://github.com/LightNetDev/LightNet/pull/486) [`6c2ae46`](https://github.com/LightNetDev/LightNet/commit/6c2ae46332451bec3760f1619f06081d526cd7fd) - Update dependencies.

## 4.4.2

### Patch Changes

- [#483](https://github.com/LightNetDev/LightNet/pull/483) [`4cffda8`](https://github.com/LightNetDev/LightNet/commit/4cffda83df30250f8fbfab951ee788a0986737e0) - Update dependencies.
- Updated dependencies [[`4cffda8`](https://github.com/LightNetDev/LightNet/commit/4cffda83df30250f8fbfab951ee788a0986737e0), [`4cffda8`](https://github.com/LightNetDev/LightNet/commit/4cffda83df30250f8fbfab951ee788a0986737e0)]:
  - lightnet@4.11.2

## 4.4.1

### Patch Changes

- [#477](https://github.com/LightNetDev/LightNet/pull/477) [`67d9a6e`](https://github.com/LightNetDev/LightNet/commit/67d9a6eab378697f0baa80b70939b69c8fbdf237) - Update dependencies.
- Updated dependencies [[`67d9a6e`](https://github.com/LightNetDev/LightNet/commit/67d9a6eab378697f0baa80b70939b69c8fbdf237), [`67d9a6e`](https://github.com/LightNetDev/LightNet/commit/67d9a6eab378697f0baa80b70939b69c8fbdf237)]:
  - lightnet@4.10.0

## 4.4.0

### Minor Changes

- [#475](https://github.com/LightNetDev/LightNet/pull/475) [`24a5813`](https://github.com/LightNetDev/LightNet/commit/24a58138e83824c7f740b77c2373f152c6d02eb7) - Support `SoftwareApplication` and `WebPage` as media type structured data classifications in JSON definitions and the admin interface. For these types, use the first content entry's HTTP(S) link as the resource URL and identify the LightNet detail page with `mainEntityOfPage`. Retain the detail URL when the first entry is an upload or has no valid HTTP(S) URL.

### Patch Changes

- Updated dependencies [[`24a5813`](https://github.com/LightNetDev/LightNet/commit/24a58138e83824c7f740b77c2373f152c6d02eb7)]:
  - lightnet@4.9.0

## 4.3.0

### Minor Changes

- [#473](https://github.com/LightNetDev/LightNet/pull/473) [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6) - Add an optional `schemaType` field to media types, supporting `CreativeWork`, `Book`, `Article`, `DigitalDocument`, `AudioObject`, `VideoObject`, and `ImageObject`. Explicit types determine the main JSON-LD type independently of the page layout, while audio, video, and document files retain their own types. Omitting the field preserves automatic inference. The field is also available in the admin interface.

### Patch Changes

- [#473](https://github.com/LightNetDev/LightNet/pull/473) [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6) - Removed behaviour around adding Astro base path.

- [#473](https://github.com/LightNetDev/LightNet/pull/473) [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6) - Update dependencies.
- Updated dependencies [[`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6), [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6), [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6), [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6), [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6), [`9e673cf`](https://github.com/LightNetDev/LightNet/commit/9e673cfdc58cab88f96d2f3a22d23b327be626a6)]:
  - lightnet@4.8.0

## 4.2.3

### Patch Changes

- [#456](https://github.com/LightNetDev/LightNet/pull/456) [`2c49737`](https://github.com/LightNetDev/LightNet/commit/2c4973792aa695a2b19acc04744aca39bb7f868d) - Serve the development admin as plain HTML loading Sveltia from the CDN, pinned to the installed npm package version, to prevent reloads from interrupting local saves. Keep normal Astro bundling in production and preserve custom admin paths and Astro base paths without requiring files in the site's public directory.

- [#456](https://github.com/LightNetDev/LightNet/pull/456) [`2c49737`](https://github.com/LightNetDev/LightNet/commit/2c4973792aa695a2b19acc04744aca39bb7f868d) - Update dependencies.
- Updated dependencies [[`2c49737`](https://github.com/LightNetDev/LightNet/commit/2c4973792aa695a2b19acc04744aca39bb7f868d), [`2c49737`](https://github.com/LightNetDev/LightNet/commit/2c4973792aa695a2b19acc04744aca39bb7f868d)]:
  - lightnet@4.6.2

## 4.2.2

### Patch Changes

- [#449](https://github.com/LightNetDev/LightNet/pull/449) [`b4b1ba9`](https://github.com/LightNetDev/LightNet/commit/b4b1ba9e591af8f6870f2b3eb04029820a008393) - Update dependencies
- Updated dependencies [[`b4b1ba9`](https://github.com/LightNetDev/LightNet/commit/b4b1ba9e591af8f6870f2b3eb04029820a008393), [`b4b1ba9`](https://github.com/LightNetDev/LightNet/commit/b4b1ba9e591af8f6870f2b3eb04029820a008393), [`b4b1ba9`](https://github.com/LightNetDev/LightNet/commit/b4b1ba9e591af8f6870f2b3eb04029820a008393)]:
  - lightnet@4.6.0

## 4.2.1

### Patch Changes

- [#435](https://github.com/LightNetDev/LightNet/pull/435) [`0b1a76e`](https://github.com/LightNetDev/LightNet/commit/0b1a76ed07fd6a7c2cf573a5399e67dabf23786f) - Update dependencies

## 4.2.0

### Minor Changes

- [#425](https://github.com/LightNetDev/LightNet/pull/425) [`d21b3c1`](https://github.com/LightNetDev/LightNet/commit/d21b3c18fe5368555be56015625632b391c29dd8) - Added summaryLocale config option to support choosing the language for entry summaries.

## 4.1.0

### Minor Changes

- [#421](https://github.com/LightNetDev/LightNet/pull/421) [`9935fa9`](https://github.com/LightNetDev/LightNet/commit/9935fa94b22a4f70d09ac7118ee9abc1c63bfad3) - Automatically generate new entry slugs from entry name or title.

- [#421](https://github.com/LightNetDev/LightNet/pull/421) [`9935fa9`](https://github.com/LightNetDev/LightNet/commit/9935fa94b22a4f70d09ac7118ee9abc1c63bfad3) - Improve edit button handling

  - header icon menu will now show admin button
  - details page will show edit button for all admin ui paths

- [#421](https://github.com/LightNetDev/LightNet/pull/421) [`9935fa9`](https://github.com/LightNetDev/LightNet/commit/9935fa94b22a4f70d09ac7118ee9abc1c63bfad3) - Support gif uploads through admin ui.

- [#421](https://github.com/LightNetDev/LightNet/pull/421) [`9935fa9`](https://github.com/LightNetDev/LightNet/commit/9935fa94b22a4f70d09ac7118ee9abc1c63bfad3) - Add experimental options to hide/show admin UI collections and fields:

  Hiding:

  - `experimental.hideCategoriesCollection` (default: `false`): Hide `categories` collection.
  - `experimental.hideMediaTypesCollection` (default: `false`): Hide `media-types` collection.
  - `experimental.hideMediaCollectionsCollection` (default: `false`): Hide `media-collections` collection.
  - `experimental.hideAuthorsField` (default: `false`): Hide authors field in the media item editor.
  - `experimental.hideCategoriesField` (default: `false`): Hide categories field in the media item editor.

  Showing:

  - `experimental.showContentLabelField` (default: `true`): Show `content[].label` field in the media item editor.
  - `experimental.showDateCreatedField` (default: `true`): Show `dateCreated` field in the media item editor.
  - `experimental.showCommonIdField` (default: `true`): Show `commonId` field in the media item editor.
  - `experimental.showSlugField` (default: `true`): Show `slug` field editor for new collection entries.

### Patch Changes

- [#421](https://github.com/LightNetDev/LightNet/pull/421) [`9935fa9`](https://github.com/LightNetDev/LightNet/commit/9935fa94b22a4f70d09ac7118ee9abc1c63bfad3) - Update dependencies.

- [#421](https://github.com/LightNetDev/LightNet/pull/421) [`9935fa9`](https://github.com/LightNetDev/LightNet/commit/9935fa94b22a4f70d09ac7118ee9abc1c63bfad3) - Reduce max image dimension to 1024px for sveltia image uploads.

- [#421](https://github.com/LightNetDev/LightNet/pull/421) [`9935fa9`](https://github.com/LightNetDev/LightNet/commit/9935fa94b22a4f70d09ac7118ee9abc1c63bfad3) - Disable image transforms for content file uploads.

- [#421](https://github.com/LightNetDev/LightNet/pull/421) [`9935fa9`](https://github.com/LightNetDev/LightNet/commit/9935fa94b22a4f70d09ac7118ee9abc1c63bfad3) - Improve hints and descriptions in Sveltia based Admin UI.

## 4.0.15

### Patch Changes

- [#419](https://github.com/LightNetDev/LightNet/pull/419) [`fd6d5ee`](https://github.com/LightNetDev/LightNet/commit/fd6d5ee064fb98a969efddf8c183dfc26433e515) - Accept no config object for sveltia admin integration.

## 4.0.14

### Patch Changes

- [#417](https://github.com/LightNetDev/LightNet/pull/417) [`ce1eaa9`](https://github.com/LightNetDev/LightNet/commit/ce1eaa9acf8dc50b6cd413be3553c53068b4d234) - Update dependencies

## 4.0.13

### Patch Changes

- [#415](https://github.com/LightNetDev/LightNet/pull/415) [`af6b338`](https://github.com/LightNetDev/LightNet/commit/af6b338bb84a45f6a45dc72c9f7be5a6d315c76b) - Update dependencies

## 4.0.12

### Patch Changes

- [#413](https://github.com/LightNetDev/LightNet/pull/413) [`3bdac34`](https://github.com/LightNetDev/LightNet/commit/3bdac343f7a0d18c63e5fb25c306b4eb2a3af9be) - Update dependencies after setting pnpm minReleaseAge to one day.

## 4.0.11

### Patch Changes

- [#411](https://github.com/LightNetDev/LightNet/pull/411) [`d604857`](https://github.com/LightNetDev/LightNet/commit/d604857b64c48d769604d4e9027205ef9c39c51f) - Update dependencies

## 4.0.10

### Patch Changes

- [#407](https://github.com/LightNetDev/LightNet/pull/407) [`e5fa59b`](https://github.com/LightNetDev/LightNet/commit/e5fa59bbfce0aca158db08c91201fc8e03ecbaeb) - Update dependencies

## 4.0.9

### Patch Changes

- [#404](https://github.com/LightNetDev/LightNet/pull/404) [`5acab49`](https://github.com/LightNetDev/LightNet/commit/5acab49ca79078edbba3868b9b7bce249b2fca8a) - Update dependencies.

## 4.0.8

### Patch Changes

- [#394](https://github.com/LightNetDev/LightNet/pull/394) [`d8a1a2d`](https://github.com/LightNetDev/LightNet/commit/d8a1a2d9049b0fe0d37402f9e2435480fcaa0e15) - Update dependencies

## 4.0.7

### Patch Changes

- [#391](https://github.com/LightNetDev/LightNet/pull/391) [`384e125`](https://github.com/LightNetDev/LightNet/commit/384e1259e3b0d18f7f93e2c83ec2e40952bbe5fd) - Fix max file size calculation

- [#391](https://github.com/LightNetDev/LightNet/pull/391) [`384e125`](https://github.com/LightNetDev/LightNet/commit/384e1259e3b0d18f7f93e2c83ec2e40952bbe5fd) - Update dependencies

## 4.0.6

### Patch Changes

- [#387](https://github.com/LightNetDev/LightNet/pull/387) [`d7969dc`](https://github.com/LightNetDev/LightNet/commit/d7969dcaa65417316b129f50602d3473813f52fe) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

- [#387](https://github.com/LightNetDev/LightNet/pull/387) [`d7969dc`](https://github.com/LightNetDev/LightNet/commit/d7969dcaa65417316b129f50602d3473813f52fe) Thanks [@smn-cds](https://github.com/smn-cds)! - Move `lightnet` from a direct dependency to a peer dependency for `@lightnet/sveltia-admin`.

  Consumer sites should install `lightnet` directly alongside `@lightnet/sveltia-admin`.

- [#387](https://github.com/LightNetDev/LightNet/pull/387) [`d7969dc`](https://github.com/LightNetDev/LightNet/commit/d7969dcaa65417316b129f50602d3473813f52fe) Thanks [@smn-cds](https://github.com/smn-cds)! - Use slugify filenames for R2 uploads

## 4.0.5

### Patch Changes

- [#382](https://github.com/LightNetDev/LightNet/pull/382) [`c6c8f31`](https://github.com/LightNetDev/LightNet/commit/c6c8f31adf464a842739f2b99d858aa0ba5d43e9) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

- [#382](https://github.com/LightNetDev/LightNet/pull/382) [`c6c8f31`](https://github.com/LightNetDev/LightNet/commit/c6c8f31adf464a842739f2b99d858aa0ba5d43e9) Thanks [@smn-cds](https://github.com/smn-cds)! - Add experimental support for Cloudflare-R2 through sveltia admin

## 4.0.4

### Patch Changes

- [#380](https://github.com/LightNetDev/LightNet/pull/380) [`4efb5b5`](https://github.com/LightNetDev/LightNet/commit/4efb5b5bf4fccc1f6314911e1cfb395c0488ff98) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

- [#380](https://github.com/LightNetDev/LightNet/pull/380) [`4efb5b5`](https://github.com/LightNetDev/LightNet/commit/4efb5b5bf4fccc1f6314911e1cfb395c0488ff98) Thanks [@smn-cds](https://github.com/smn-cds)! - Update pnpm settings to make supply chain attacks less likely

## 4.0.3

### Patch Changes

- [#378](https://github.com/LightNetDev/LightNet/pull/378) [`bc3d294`](https://github.com/LightNetDev/LightNet/commit/bc3d2949baacb6c577770de18902ddbd04ede10f) Thanks [@smn-cds](https://github.com/smn-cds)! - Improve language admin ui label

- [#378](https://github.com/LightNetDev/LightNet/pull/378) [`bc3d294`](https://github.com/LightNetDev/LightNet/commit/bc3d2949baacb6c577770de18902ddbd04ede10f) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

## 4.0.2

### Patch Changes

- [#374](https://github.com/LightNetDev/LightNet/pull/374) [`efcedcf`](https://github.com/LightNetDev/LightNet/commit/efcedcf6ef06e16e2b9151e14de8dd8337ff76da) Thanks [@smn-cds](https://github.com/smn-cds)! - Update dependencies

- [#374](https://github.com/LightNetDev/LightNet/pull/374) [`efcedcf`](https://github.com/LightNetDev/LightNet/commit/efcedcf6ef06e16e2b9151e14de8dd8337ff76da) Thanks [@smn-cds](https://github.com/smn-cds)! - Use ascii encoding for sveltia slugs

- [#374](https://github.com/LightNetDev/LightNet/pull/374) [`efcedcf`](https://github.com/LightNetDev/LightNet/commit/efcedcf6ef06e16e2b9151e14de8dd8337ff76da) Thanks [@smn-cds](https://github.com/smn-cds)! - Disable reorder from languages admin.

## 4.0.1

### Patch Changes

- [#368](https://github.com/LightNetDev/LightNet/pull/368) [`e47f57b`](https://github.com/LightNetDev/LightNet/commit/e47f57b620ef269f49341e976d71b50e42c23f8a) Thanks [@smn-cds](https://github.com/smn-cds)! - Limit published package contents to runtime files only.

## 4.0.0

### Major Changes

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - The `imagesFolder` option was removed from `@lightnet/sveltia-admin`, and image fields now always use the content-adjacent `images` directory.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - The experimental Decap-based admin integration was replaced by `@lightnet/sveltia-admin`, which no longer accepts a `languages` option.

### Minor Changes

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Add an experimental `useLanguagesCollection` option to `sveltiaAdmin(...)` so sites can edit LightNet languages through a root-level `languages.json` file.
  To use it, move the `languages` array out of `lightnet(...)` into `languages.json`, import that file back into `astro.config.*`, and enable `experimental.useLanguagesCollection`.

### Patch Changes

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - `commonId` is now optional for media items in both `lightnet` schema validation and `@lightnet/sveltia-admin`.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Export `pathWithBase` from `lightnet/utils` and use that public entrypoint inside `@lightnet/sveltia-admin` so published installs resolve the media edit button controller correctly.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Normalize `sveltiaAdmin({ path })` values before composing admin routes and config URLs so documented paths like `/admin` resolve correctly.

- [#361](https://github.com/LightNetDev/LightNet/pull/361) [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce) Thanks [@smn-cds](https://github.com/smn-cds)! - Respect Astro `base` paths for Sveltia Admin URLs so the CMS config request and media edit-button links work correctly when a site is deployed under a subpath such as `/docs`.

- Updated dependencies [[`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce), [`65b3eec`](https://github.com/LightNetDev/LightNet/commit/65b3eec5b68565237b46c6423d21257ad4747dce)]:
  - lightnet@4.0.0
