---
"lightnet": patch
---

Make the search page faster. The search index starts loading together with the page scripts instead of after them, the text search runs once instead of twice, changing a filter no longer reruns the text search, and pages that show the search no longer load the search index twice. Other pages prefetch the search index after they have loaded.
