import { VideoProvider, VideoMetadata, DownloadOption } from "./provider-interface";

interface CachedResult {
  metadata: VideoMetadata;
  options: DownloadOption[];
  timestamp: number;
}

export class InstagramProvider implements VideoProvider {
  readonly name = "InstagramProvider";
  private cache = new Map<string, CachedResult>();

  async validateUrl(url: string): Promise<boolean> {
    const trimmed = url.toLowerCase();
    return (
      (trimmed.includes("instagram.com") || trimmed.includes("instagr.am")) &&
      (trimmed.includes("/reel/") || trimmed.includes("/reels/") || trimmed.includes("/p/"))
    );
  }

  private async resolveUpstream(url: string): Promise<CachedResult> {
    const existing = this.cache.get(url);
    if (existing && Date.now() - existing.timestamp < 300_000) {
      return existing;
    }

    let detectedTitle: string | null = null;
    let detectedThumbnail: string | null = null;
    const options: DownloadOption[] = [];

    const apiKey = process.env.INSTAGRAM_PROVIDER_API_KEY || process.env.RAPIDAPI_KEY;

    if (apiKey) {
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
            signal: AbortSignal.timeout(10000),
          });

          if (res.ok) {
            const data = await res.json();

            // 1. Check title
            if (data?.title) detectedTitle = data.title;

            // 2. Process data.result array (from instagram-downloader-api5)
            if (Array.isArray(data?.result)) {
              for (const item of data.result) {
                const filename = (item?.filename || "").toLowerCase();
                const itemUrl = item?.url || "";
                const isJpg = filename.endsWith(".jpg") || filename.endsWith(".jpeg") || filename.endsWith(".webp");

                // Thumbnail detection
                if (item?.thumb && !detectedThumbnail) {
                  detectedThumbnail = item.thumb;
                } else if (isJpg && !detectedThumbnail && itemUrl) {
                  detectedThumbnail = itemUrl;
                }

                // Video stream detection: must be mp4 or non-image stream
                if (itemUrl && (!isJpg || filename.endsWith(".mp4") || itemUrl.includes(".mp4"))) {
                  options.push({
                    url: itemUrl,
                    format: "MP4",
                    quality: item?.quality || "1080p Full HD",
                  });
                }
              }

              // Fallback if all items were marked jpg but video exists in last item
              if (options.length === 0 && data.result.length > 0) {
                const lastItem = data.result[data.result.length - 1];
                if (lastItem?.url) {
                  options.push({
                    url: lastItem.url,
                    format: "MP4",
                    quality: "1080p Full HD",
                  });
                }
              }
            }

            // 3. Process data.media array
            if (options.length === 0 && Array.isArray(data?.media)) {
              for (const m of data.media) {
                const mediaUrl = m?.url || m?.download_url;
                if (mediaUrl) {
                  options.push({
                    url: mediaUrl,
                    format: "MP4",
                    quality: m?.quality || "1080p Full HD",
                  });
                }
                if (m?.thumbnail && !detectedThumbnail) {
                  detectedThumbnail = m.thumbnail;
                }
              }
            }

            // 4. Process direct download_url or data[0]
            if (options.length === 0) {
              const directUrl = data?.download_url || data?.url || (Array.isArray(data?.data) ? data.data[0]?.url : null);
              if (directUrl) {
                options.push({
                  url: directUrl,
                  format: "MP4",
                  quality: data?.quality || "1080p Full HD",
                });
              }
              if (data?.thumbnail && !detectedThumbnail) {
                detectedThumbnail = data.thumbnail;
              }
            }

            // If we successfully found download options, stop iterating endpoints
            if (options.length > 0) {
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
          next: { revalidate: 3600 },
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

    const result: CachedResult = {
      metadata: {
        title: detectedTitle || "Instagram Reel",
        thumbnail: detectedThumbnail,
        duration: null,
        platform: "instagram",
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
