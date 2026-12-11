---
"@lightnet/sveltia-admin": patch
---

Fix `experimental.showSlugField: false` not hiding the Slug editor. Slugs of saved entries can no longer be renamed in the Slug panel, because renaming changes URLs and breaks references.
