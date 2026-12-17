import { expect, test } from "vitest"

import { parseVideoUrl } from "../../src/utils/parse-video-url"

const parse = (url: string) => parseVideoUrl(new URL(url))

test.each([
  ["https://www.youtube.com/embed/ABC123abc", "ABC123abc"],
  ["https://www.youtube.com/watch?v=ABC123abc", "ABC123abc"],
  ["https://youtube.com/watch?v=ABC123abc", "ABC123abc"],
  ["https://youtube.com/embed/ABC123abc", "ABC123abc"],
  ["https://youtu.be/ABC123abc", "ABC123abc"],
  ["https://youtu.be/ABC123abc?t=10", "ABC123abc"],
  ["https://www.youtube-nocookie.com/embed/ABC123abc", "ABC123abc"],
])("embeds YouTube video %s through youtube-nocookie", (url, id) => {
  expect(parse(url)).toEqual({
    provider: "youtube",
    id,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
  })
})

test.each([
  ["https://vimeo.com/12345678", "https://player.vimeo.com/video/12345678"],
  [
    "https://player.vimeo.com/video/12345678",
    "https://player.vimeo.com/video/12345678",
  ],
  [
    "https://player.vimeo.com/video/12345678?h=secret",
    "https://player.vimeo.com/video/12345678?h=secret",
  ],
])("embeds Vimeo video %s", (url, embedUrl) => {
  expect(parse(url)).toEqual({ provider: "vimeo", id: "12345678", embedUrl })
})

test.each([
  "https://domain.com/video.mp4",
  "https://example.com/watch?v=ABC123abc",
  "https://www.youtube.com/",
  "https://www.youtube.com/watch",
  "https://youtu.be/",
  "https://www.youtube-nocookie.com/embed/",
  "https://vimeo.com/channels/staffpicks",
  "https://player.vimeo.com/video/",
])("does not recognize %s as a hosted video", (url) => {
  expect(parse(url)).toBeUndefined()
})
