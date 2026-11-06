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
        // Try verified instagram-downloader-api5 endpoint
        const endpoints = [
          `https://instagram-downloader-api5.p.rapidapi.com/api/v1/download?url=${encodeURIComponent(url)}`,
          `https://instagram-downloader-api5.p.rapidapi.com/downloadMedia?url=${encodeURIComponent(url)}`,
          `https://instagram-downloader-api5.p.rapidapi.com/index?url=${encodeURIComponent(url)}`,
          `https://instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com/get-info-rapidapi`,
        ];

        for (const ep of endpoints) {
          try {
            const host = ep.includes("instagram-downloader-api5")
              ? "instagram-downloader-api5.p.rapidapi.com"
              : "instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com";

            const isPost = ep.includes("get-info-rapidapi");
            const res = await fetch(ep, {
              method: isPost ? "POST" : "GET",
              headers: {
                ...(isPost ? { "Content-Type": "application/json" } : {}),
                "x-rapidapi-key": apiKey,
                "x-rapidapi-host": host,
              },
              ...(isPost ? { body: JSON.stringify({ url }) } : {}),
              signal: AbortSignal.timeout(8000),
            });

            if (res.ok) {
              const data = await res.json();
              const downloadUrl =
                (Array.isArray(data?.result) ? data.result[0]?.url : null) ||
                data?.download_url ||
                data?.media ||
                data?.url ||
                (Array.isArray(data?.media) ? data.media[0]?.url : null) ||
                data?.data?.[0]?.url;

              if (downloadUrl) {
                return [
                  {
                    url: downloadUrl,
                    format: "MP4",
                    quality: data?.quality || "1080p Full HD",
                  },
                ];
              }
            }
          } catch {
            // Continue to next endpoint attempt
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

