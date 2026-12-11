export type HostedVideo = {
  provider: "youtube" | "vimeo"
  id: string
  embedUrl: string
}

const YOUTUBE_HOSTS = ["youtube.com", "www.youtube.com"]
const YOUTUBE_SHORT_HOST = "youtu.be"
const YOUTUBE_NOCOOKIE_HOST = "www.youtube-nocookie.com"
const YOUTUBE_EMBED_PREFIX = "/embed/"
const YOUTUBE_WATCH_PATH = "/watch"
const YOUTUBE_EMBED_BASE = `https://${YOUTUBE_NOCOOKIE_HOST}${YOUTUBE_EMBED_PREFIX}`

const VIMEO_HOST = "vimeo.com"
const VIMEO_PLAYER_HOST = "player.vimeo.com"
const VIMEO_PLAYER_PREFIX = "/video/"
const VIMEO_EMBED_BASE = `https://${VIMEO_PLAYER_HOST}${VIMEO_PLAYER_PREFIX}`
const VIMEO_ID = /^\d+\/?$/

export function parseVideoUrl(url: URL): HostedVideo | undefined {
  const { hostname, pathname } = url

  if (YOUTUBE_HOSTS.includes(hostname)) {
    return youtube(
      pathname.startsWith(YOUTUBE_EMBED_PREFIX)
        ? pathname.slice(YOUTUBE_EMBED_PREFIX.length)
        : pathname === YOUTUBE_WATCH_PATH
          ? url.searchParams.get("v")
          : null,
    )
  }
  if (hostname === YOUTUBE_SHORT_HOST) {
    return youtube(pathname.slice(1))
  }
  if (
    hostname === YOUTUBE_NOCOOKIE_HOST &&
    pathname.startsWith(YOUTUBE_EMBED_PREFIX)
  ) {
    return youtube(pathname.slice(YOUTUBE_EMBED_PREFIX.length))
  }

  if (hostname === VIMEO_HOST) {
    return vimeo(pathname.slice(1))
  }
  if (
    hostname === VIMEO_PLAYER_HOST &&
    pathname.startsWith(VIMEO_PLAYER_PREFIX)
  ) {
    const video = vimeo(pathname.slice(VIMEO_PLAYER_PREFIX.length))
    // Unlisted Vimeo videos only play with their `h` hash query parameter.
    return video && { ...video, embedUrl: url.href }
  }
}

function youtube(id: string | null): HostedVideo | undefined {
  if (!id) {
    return undefined
  }
  return { provider: "youtube", id, embedUrl: `${YOUTUBE_EMBED_BASE}${id}` }
}

function vimeo(path: string): HostedVideo | undefined {
  if (!VIMEO_ID.test(path)) {
    return undefined
  }
  const id = path.replace(/\/$/, "")
  return { provider: "vimeo", id, embedUrl: `${VIMEO_EMBED_BASE}${id}` }
}
