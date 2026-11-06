import { VideoProvider, VideoMetadata, DownloadOption } from "./provider-interface";

export class FacebookProvider implements VideoProvider {
  readonly name = "FacebookProvider";

  async validateUrl(url: string): Promise<boolean> {
    const trimmed = url.toLowerCase();
    return (
      (trimmed.includes("facebook.com") || trimmed.includes("fb.watch") || trimmed.includes("fb.com")) &&
      (trimmed.includes("/reel/") || trimmed.includes("/reels/") || trimmed.includes("/share/r/") || trimmed.includes("fb.watch"))
    );
  }

  async getMetadata(url: string): Promise<VideoMetadata> {
    try {
      // 1. Check Facebook public oEmbed endpoint
      const oembedUrl = `https://www.facebook.com/plugins/video/oembed.json/?url=${encodeURIComponent(url)}`;
      const response = await fetch(oembedUrl, {
        headers: { "User-Agent": "BaixarReels-Bot/1.0" },
        next: { revalidate: 3600 },
      });

      if (response.ok) {
        const data = await response.json();
        return {
          title: data.title || (data.author_name ? `Vídeo de ${data.author_name}` : "Facebook Reel"),
          thumbnail: null,
          duration: null,
          platform: "facebook",
          authorName: data.author_name || null,
        };
      }
    } catch {
      // Fallback
    }

    return {
      title: "Facebook Reel",
      thumbnail: null,
      duration: null,
      platform: "facebook",
    };
  }

  async getDownloadOptions(url: string): Promise<DownloadOption[]> {
    const apiKey = process.env.FACEBOOK_PROVIDER_API_KEY || process.env.RAPIDAPI_KEY;

    if (apiKey) {
      try {
        const apiUrl = `https://facebook-reel-and-video-downloader.p.rapidapi.com/app/main.php?url=${encodeURIComponent(url)}`;
        const res = await fetch(apiUrl, {
          method: "GET",
          headers: {
            "x-rapidapi-key": apiKey,
            "x-rapidapi-host": "facebook-reel-and-video-downloader.p.rapidapi.com",
          },
        });

        if (res.ok) {
          const data = await res.json();
          const options: DownloadOption[] = [];

          if (data?.links?.["Download High Quality"]) {
            options.push({
              url: data.links["Download High Quality"],
              format: "MP4",
              quality: "HD (1080p/720p)",
            });
          }

          if (data?.links?.["Download Low Quality"]) {
            options.push({
              url: data.links["Download Low Quality"],
              format: "MP4",
              quality: "SD (480p)",
            });
          }

          if (options.length > 0) {
            return options;
          }

          const fallbackUrl = data?.links?.["Download SD Quality"] || data?.downloadUrl;
          if (fallbackUrl) {
            return [{ url: fallbackUrl, format: "MP4", quality: "SD" }];
          }
        }
      } catch (err) {
        console.error("Facebook upstream provider failed:", err);
      }
    }

    return [];
  }

  async getProviderStatus(): Promise<boolean> {
    return true;
  }
}

