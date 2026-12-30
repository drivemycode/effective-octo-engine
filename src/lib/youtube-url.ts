const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

/** Accept ordinary watch, share, Shorts, live, embed URLs, and raw video IDs. */
export function getYouTubeId(input: string): string | null {
  const value = input.trim();
  if (VIDEO_ID.test(value)) return value;
  if (!value) return null;

  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    if (!["https:", "http:"].includes(url.protocol)) return null;

    const host = url.hostname.toLowerCase();
    const segments = url.pathname.split("/").filter(Boolean);
    let id: string | null = null;

    if (host === "youtu.be" || host === "www.youtu.be") {
      id = segments[0] ?? null;
    } else if (["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com"].includes(host)) {
      if (url.pathname === "/watch") id = url.searchParams.get("v");
      else if (["shorts", "embed", "live"].includes(segments[0])) id = segments[1] ?? null;
    } else if (["youtube-nocookie.com", "www.youtube-nocookie.com"].includes(host) && segments[0] === "embed") {
      id = segments[1] ?? null;
    }

    return id && VIDEO_ID.test(id) ? id : null;
  } catch {
    return null;
  }
}
