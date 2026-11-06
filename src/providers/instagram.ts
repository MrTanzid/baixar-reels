import { VideoProvider, VideoMetadata, DownloadOption } from "./provider-interface";

export class InstagramProvider implements VideoProvider {
  readonly name = "InstagramProvider";

  async validateUrl(url: string): Promise<boolean> {
    const trimmed = url.toLowerCase();
    return (
      (trimmed.includes("instagram.com") || trimmed.includes("instagr.am")) &&
      (trimmed.includes("/reel/") || trimmed.includes("/reels/") || trimmed.includes("/p/"))
    );
  }

  async getMetadata(url: string): Promise<VideoMetadata> {
    try {
      // 1. Attempt official oEmbed public endpoint for metadata
      const oembedUrl = `https://api.instagram.com/oembed/?url=${encodeURIComponent(url)}`;
      const response = await fetch(oembedUrl, {
        headers: { "User-Agent": "BaixarReels-Bot/1.0" },
        next: { revalidate: 3600 },
      });

      if (response.ok) {
        const data = await response.json();
        return {
          title: data.title || (data.author_name ? `Reel de @${data.author_name}` : "Instagram Reel"),
          thumbnail: data.thumbnail_url || null,
          duration: null,
          platform: "instagram",
          authorName: data.author_name || null,
        };
      }
    } catch {
      // Fallback if oEmbed is rate limited or unavailable
    }

    // Default metadata model
    return {
      title: "Instagram Reel",
      thumbnail: null,
      duration: null,
      platform: "instagram",
    };
  }

  async getDownloadOptions(url: string): Promise<DownloadOption[]> {
    const apiKey = process.env.INSTAGRAM_PROVIDER_API_KEY || process.env.RAPIDAPI_KEY;

    // If an authorized partner API key is configured in environment:
    if (apiKey) {
      try {
        const res = await fetch("https://instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com/get-info-rapidapi", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-key": apiKey,
            "x-rapidapi-host": "instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com",
          },
          body: JSON.stringify({ url }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data && data.download_url) {
            return [
              {
                url: data.download_url,
                format: "MP4",
                quality: data.quality || "HD",
              },
            ];
          }
        }
      } catch (err) {
        console.error("Instagram upstream provider failed:", err);
      }
    }

    // If no external provider returns a stream, return honest unavailable options
    // (Never simulate or bypass authentication)
    return [];
  }

  async getProviderStatus(): Promise<boolean> {
    return true;
  }
}

