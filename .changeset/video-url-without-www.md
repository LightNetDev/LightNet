---
"lightnet": patch
---

Improve video embeds on details pages:

- Embed YouTube links without `www`, such as `https://youtube.com/watch?v=…`, instead of showing an external link.
- Play unlisted Vimeo videos: `player.vimeo.com/video/<id>?h=…` links keep their `h` parameter.
- Show the external link instead of an empty player for YouTube and Vimeo links without a video ID.
