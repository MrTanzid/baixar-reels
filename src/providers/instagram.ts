import { VideoProvider, VideoMetadata, DownloadOption } from "./provider-interface";
import { extractMediaDetails } from "@/lib/media-helper";
import { TtlCache } from "@/lib/cache";
import { snapsave } from "snapsave-media-downloader";

interface CachedResult {
  metadata: VideoMetadata;
  options: DownloadOption[];
}

export class InstagramProvider implements VideoProvider {
  readonly name = "InstagramProvider";
  private cache = new TtlCache<CachedResult>(300_000, 250);

  async validateUrl(url: string): Promise<boolean> {
    const trimmed = url.toLowerCase();
    return (
      (trimmed.includes("instagram.com") || trimmed.includes("instagr.am")) &&
      (trimmed.includes("/reel/") ||
        trimmed.includes("/reels/") ||
        trimmed.includes("/p/") ||
        trimmed.includes("/tv/"))
    );
  }

  private async resolveUpstream(url: string): Promise<CachedResult> {
    const existing = this.cache.get(url);
    if (existing) {
      return existing;
    }

    let detectedTitle: string | null = null;
    let detectedThumbnail: string | null = null;
    const videoOptions: DownloadOption[] = [];
    const imageOptions: DownloadOption[] = [];

    // TIER 1: SnapVideo Engine
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const SnapVideo = require("cakkatrok-instagram-downloader");
      const snapRes = await SnapVideo.media(url);
      if (snapRes && Array.isArray(snapRes.media)) {
        for (const m of snapRes.media) {
          if (!m.url) continue;
          const details = extractMediaDetails(m.url, m.filename);
          if (m.type === "video" || details.isVideo) {
            videoOptions.push({
              url: m.url,
              format: "MP4",
              quality: "1080p Full HD (MP4)",
            });
          } else if (m.type === "photo" || details.isImage) {
            if (!detectedThumbnail) detectedThumbnail = details.directUrl || m.url;
            imageOptions.push({
              url: m.url,
              format: "JPG",
              quality: "Foto em Alta Resolução (JPG)",
            });
          }
        }
      }
    } catch {
      // Proceed to next tier
    }

    // TIER 2: SnapSave Engine Fallback
    if (videoOptions.length === 0 && imageOptions.length === 0) {
      try {
        const snapSaveRes = await snapsave(url, { retry: 1, retryDelay: 400 });
        if (snapSaveRes?.success && snapSaveRes.data) {
          if (!detectedTitle && snapSaveRes.data.description) {
            detectedTitle = snapSaveRes.data.description.slice(0, 120);
          }
          if (!detectedThumbnail && snapSaveRes.data.preview) {
            detectedThumbnail = snapSaveRes.data.preview;
          }
          if (Array.isArray(snapSaveRes.data.media)) {
            for (const m of snapSaveRes.data.media) {
              if (!m.url || m.shouldRender) continue;
              if (m.thumbnail && !detectedThumbnail) {
                detectedThumbnail = m.thumbnail;
              }
              const details = extractMediaDetails(m.url);
              if (m.type === "video" || details.isVideo) {
                videoOptions.push({
                  url: m.url,
                  format: "MP4",
                  quality: m.resolution || "1080p Full HD (MP4)",
                });
              } else if (m.type === "image" || details.isImage) {
                if (!detectedThumbnail) detectedThumbnail = details.directUrl || m.url;
                imageOptions.push({
                  url: m.url,
                  format: "JPG",
                  quality: m.resolution || "Alta Resolução (JPG)",
                });
              }
            }
          }
        }
      } catch {
        // Proceed to next tier
      }
    }

    // TIER 3: RapidAPI Endpoints
    const apiKey = process.env.INSTAGRAM_PROVIDER_API_KEY || process.env.RAPIDAPI_KEY;

    if (videoOptions.length === 0 && apiKey) {
      const endpoints = [
        `https://instagram-downloader-api5.p.rapidapi.com/api/v1/download?url=${encodeURIComponent(url)}`,
      ];

      for (const ep of endpoints) {
        try {
          const res = await fetch(ep, {
            method: "GET",
            headers: {
              "x-rapidapi-key": apiKey,
              "x-rapidapi-host": "instagram-downloader-api5.p.rapidapi.com",
            },
            signal: AbortSignal.timeout(10000),
          });

          if (res.ok) {
            const data = await res.json();

            if (data?.title) detectedTitle = data.title;

            if (Array.isArray(data?.result)) {
              for (const item of data.result) {
                const itemUrl = item?.url || "";
                if (!itemUrl) continue;

                const details = extractMediaDetails(itemUrl, item?.filename);

                if (item?.thumb && !detectedThumbnail) {
                  detectedThumbnail = item.thumb;
                } else if (details.isImage && !detectedThumbnail) {
                  detectedThumbnail = details.directUrl || itemUrl;
                }

                if (details.isVideo) {
                  videoOptions.push({
                    url: itemUrl,
                    format: "MP4",
                    quality: item?.quality || "1080p Full HD (MP4)",
                  });
                } else if (details.isImage) {
                  imageOptions.push({
                    url: itemUrl,
                    format: "JPG",
                    quality: item?.quality || "Foto em Alta Resolução (JPG)",
                  });
                }
              }
            }

            if (videoOptions.length === 0 && Array.isArray(data?.media)) {
              for (const m of data.media) {
                const mediaUrl = m?.url || m?.download_url;
                if (!mediaUrl) continue;

                const details = extractMediaDetails(mediaUrl, m?.filename);

                if (m?.thumbnail && !detectedThumbnail) {
                  detectedThumbnail = m.thumbnail;
                } else if (details.isImage && !detectedThumbnail) {
                  detectedThumbnail = details.directUrl || mediaUrl;
                }

                if (details.isVideo) {
                  videoOptions.push({
                    url: mediaUrl,
                    format: "MP4",
                    quality: m?.quality || "1080p Full HD (MP4)",
                  });
                } else if (details.isImage) {
                  imageOptions.push({
                    url: mediaUrl,
                    format: "JPG",
                    quality: m?.quality || "Foto em Alta Resolução (JPG)",
                  });
                }
              }
            }

            if (videoOptions.length === 0) {
              const directUrl =
                data?.download_url ||
                data?.url ||
                (Array.isArray(data?.data) ? data.data[0]?.url : null);

              if (directUrl) {
                const details = extractMediaDetails(directUrl);
                if (details.isVideo) {
                  videoOptions.push({
                    url: directUrl,
                    format: "MP4",
                    quality: data?.quality || "1080p Full HD (MP4)",
                  });
                } else if (details.isImage) {
                  if (!detectedThumbnail) detectedThumbnail = data?.thumbnail || details.directUrl || directUrl;
                  imageOptions.push({
                    url: directUrl,
                    format: "JPG",
                    quality: data?.quality || "Foto em Alta Resolução (JPG)",
                  });
                }
              }

              if (data?.thumbnail && !detectedThumbnail) {
                detectedThumbnail = data.thumbnail;
              }
            }

            if (videoOptions.length > 0) {
              break;
            }
          }
        } catch {
          // Attempt next endpoint
        }
      }
    }

    // Attempt oEmbed for metadata if thumbnail/title not captured
    if (!detectedTitle || !detectedThumbnail) {
      try {
        const oembedUrl = `https://api.instagram.com/oembed/?url=${encodeURIComponent(url)}`;
        const res = await fetch(oembedUrl, {
          headers: { "User-Agent": "BaixarReels-Bot/1.0" },
          signal: AbortSignal.timeout(5000),
        });
        if (res.ok) {
          const odata = await res.json();
          if (!detectedTitle && odata.title) detectedTitle = odata.title;
          if (!detectedTitle && odata.author_name) detectedTitle = `Reel de @${odata.author_name}`;
          if (!detectedThumbnail && odata.thumbnail_url) detectedThumbnail = odata.thumbnail_url;
        }
      } catch {
        // Fallback
      }
    }

    const finalOptions: DownloadOption[] =
      videoOptions.length > 0 ? videoOptions : imageOptions;

    const isOnlyImage = videoOptions.length === 0 && imageOptions.length > 0;

    const result: CachedResult = {
      metadata: {
        title: detectedTitle || (isOnlyImage ? "Instagram Post (Foto)" : "Instagram Reel"),
        thumbnail: detectedThumbnail,
        duration: null,
        platform: "instagram",
      },
      options: finalOptions,
    };

    if (finalOptions.length > 0) {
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
