import type { VideoEntry } from "../content/portfolio.ts";
import { getYouTubeId } from "./youtube-url.ts";

export type PortfolioVideo = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
};

/** Server-side oEmbed lookup: no API key, fixed host, bounded timeout. */
export async function resolveVideo(
  video: VideoEntry,
  fetcher: typeof fetch = fetch,
): Promise<PortfolioVideo | null> {
  const id = getYouTubeId(video.url);
  if (!id) return null;

  try {
    const url = `https://www.youtube.com/watch?v=${id}`;
    const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
    const response = await fetcher(endpoint, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    const metadata: unknown = await response.json();
    if (!metadata || typeof metadata !== "object" || !("title" in metadata) || typeof metadata.title !== "string" || !metadata.title.trim()) return null;

    return {
      id,
      title: metadata.title.trim(),
      description: video.description,
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  } catch {
    return null;
  }
}
