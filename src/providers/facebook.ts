import { VideoProvider, VideoMetadata, DownloadOption } from "./provider-interface";
import { extractMediaDetails } from "@/lib/media-helper";

interface CachedResult {
  metadata: VideoMetadata;
  options: DownloadOption[];
  timestamp: number;
}

export class FacebookProvider implements VideoProvider {
  readonly name = "FacebookProvider";
  private cache = new Map<string, CachedResult>();

  async validateUrl(url: string): Promise<boolean> {
    const trimmed = url.toLowerCase();
    return (
      (trimmed.includes("facebook.com") || trimmed.includes("fb.watch") || trimmed.includes("fb.com")) &&
      (trimmed.includes("/reel/") || trimmed.includes("/reels/") || trimmed.includes("/share/") || trimmed.includes("/watch") || trimmed.includes("/videos/") || trimmed.includes("fb.watch"))
    );
  }

  private async resolveUpstream(url: string): Promise<CachedResult> {
    const existing = this.cache.get(url);
    if (existing && Date.now() - existing.timestamp < 300_000) {
      return existing;
    }

    let detectedTitle: string | null = null;
    let detectedThumbnail: string | null = null;
    let detectedDuration: number | null = null;
    const options: DownloadOption[] = [];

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
          signal: AbortSignal.timeout(10000),
        });

        if (res.ok) {
          const data = await res.json();

          if (data?.title) detectedTitle = data.title;
          if (data?.thumbnail) detectedThumbnail = data.thumbnail;
          if (data?.media?.[0]?.image && !detectedThumbnail) {
            detectedThumbnail = data.media[0].image;
          }
          if (data?.media?.[0]?.duration_s) {
            detectedDuration = Number(data.media[0].duration_s);
          }

          if (data?.links?.["Download High Quality"]) {
            const link = data.links["Download High Quality"];
            const details = extractMediaDetails(link);
            if (!details.isImage) {
              options.push({
                url: link,
                format: "MP4",
                quality: "HD (1080p/720p)",
              });
            }
          }

          if (data?.links?.["Download Low Quality"]) {
            const link = data.links["Download Low Quality"];
            const details = extractMediaDetails(link);
            if (!details.isImage) {
              options.push({
                url: link,
                format: "MP4",
                quality: "SD (480p)",
              });
            }
          }

          if (options.length === 0 && data?.media?.[0]?.hd_url) {
            options.push({
              url: data.media[0].hd_url,
              format: "MP4",
              quality: "HD (1080p)",
            });
          }

          if (options.length === 0 && data?.media?.[0]?.sd_url) {
            options.push({
              url: data.media[0].sd_url,
              format: "MP4",
              quality: "SD",
            });
          }
        }
      } catch (err) {
        console.error("Facebook upstream provider failed:", err);
      }
    }

    // Attempt oEmbed if title or thumbnail missing
    if (!detectedTitle || !detectedThumbnail) {
      try {
        const oembedUrl = `https://www.facebook.com/plugins/video/oembed.json/?url=${encodeURIComponent(url)}`;
        const res = await fetch(oembedUrl, {
          headers: { "User-Agent": "BaixarReels-Bot/1.0" },
          next: { revalidate: 3600 },
        });

        if (res.ok) {
          const odata = await res.json();
          if (!detectedTitle && odata.title) detectedTitle = odata.title;
          if (!detectedTitle && odata.author_name) detectedTitle = `Vídeo de ${odata.author_name}`;
          if (!detectedThumbnail && odata.thumbnail_url) detectedThumbnail = odata.thumbnail_url;
        }
      } catch {
        // Fallback
      }
    }

    const result: CachedResult = {
      metadata: {
        title: detectedTitle || "Facebook Reel",
        thumbnail: detectedThumbnail,
        duration: detectedDuration,
        platform: "facebook",
      },
      options,
      timestamp: Date.now(),
    };

    this.cache.set(url, result);
    return result;
  }

  async getMetadata(url: string): Promise<VideoMetadata> {
    const res = await this.resolveUpstream(url);
    return res.metadata;
  }

  async getDownloadOptions(url: string): Promise<DownloadOption[]> {
    const res = await this.resolveUpstream(url);
    return res.options;
  }

  async getProviderStatus(): Promise<boolean> {
    return true;
  }
}
