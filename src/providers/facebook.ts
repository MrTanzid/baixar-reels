import { VideoProvider, VideoMetadata, DownloadOption } from "./provider-interface";
import { extractMediaDetails } from "@/lib/media-helper";
import { TtlCache } from "@/lib/cache";
import { snapsave } from "snapsave-media-downloader";

interface CachedResult {
  metadata: VideoMetadata;
  options: DownloadOption[];
}

export class FacebookProvider implements VideoProvider {
  readonly name = "FacebookProvider";
  private cache = new TtlCache<CachedResult>(300_000, 250);

  async validateUrl(url: string): Promise<boolean> {
    const trimmed = url.toLowerCase();
    return (
      (trimmed.includes("facebook.com") || trimmed.includes("fb.watch") || trimmed.includes("fb.com")) &&
      (trimmed.includes("/reel/") ||
        trimmed.includes("/reels/") ||
        trimmed.includes("/share/") ||
        trimmed.includes("/watch") ||
        trimmed.includes("/videos/") ||
        trimmed.includes("fb.watch"))
    );
  }

  private async resolveUpstream(url: string): Promise<CachedResult> {
    const existing = this.cache.get(url);
    if (existing) {
      return existing;
    }

    let detectedTitle: string | null = null;
    let detectedThumbnail: string | null = null;
    let detectedDuration: number | null = null;
    const options: DownloadOption[] = [];

    // TIER 1: SnapSave Engine (works without API keys)
    try {
      const snapRes = await snapsave(url, { retry: 1, retryDelay: 400 });
      if (snapRes?.success && snapRes.data) {
        if (snapRes.data.description) {
          detectedTitle = snapRes.data.description.slice(0, 120);
        }
        if (snapRes.data.preview) {
          detectedThumbnail = snapRes.data.preview;
        }
        if (Array.isArray(snapRes.data.media)) {
          // Prefer direct URLs (not requiring server-side render.php) and sort HD before SD
          const directMedia = snapRes.data.media.filter((m) => m.url && !m.shouldRender);
          directMedia.sort((a, b) => {
            const aHd = (a.resolution || "").toLowerCase().includes("hd") || (a.resolution || "").includes("720") || (a.resolution || "").includes("1080");
            const bHd = (b.resolution || "").toLowerCase().includes("hd") || (b.resolution || "").includes("720") || (b.resolution || "").includes("1080");
            return aHd === bHd ? 0 : aHd ? -1 : 1;
          });

          for (const m of directMedia) {
            if (!m.url) continue;
            if (m.thumbnail && !detectedThumbnail) detectedThumbnail = m.thumbnail;
            const details = extractMediaDetails(m.url);
            if (!details.isImage) {
              options.push({
                url: m.url,
                format: "MP4",
                quality: m.resolution || "HD (MP4)",
              });
            }
          }
        }
      }
    } catch {
      // Proceed to RapidAPI tier
    }

    // TIER 2: RapidAPI Fallback
    const apiKey = process.env.FACEBOOK_PROVIDER_API_KEY || process.env.RAPIDAPI_KEY;

    if (options.length === 0 && apiKey) {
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

          if (!detectedTitle && data?.title) detectedTitle = data.title;
          if (!detectedThumbnail && data?.thumbnail) detectedThumbnail = data.thumbnail;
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
          signal: AbortSignal.timeout(5000),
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
    };

    if (options.length > 0) {
      this.cache.set(url, result);
    }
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
