---
"lightnet": patch
---

Make the search page faster:

- The search index loads together with the page scripts, and only once.
- Changing a filter no longer reruns the text search.
- Other pages prefetch the search index after they have loaded.
