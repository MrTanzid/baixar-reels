import { VideoProvider } from "./provider-interface";
import { InstagramProvider } from "./instagram";
import { FacebookProvider } from "./facebook";
import { prisma } from "@/lib/prisma";
import { sha256, signDownloadPayload } from "@/lib/security";
import type { ValidationLang } from "@/lib/validation";

const ERROR_MESSAGES = {
  pt: {
    unavailable:
      "Não foi possível extrair o link de download deste Reel. Verifique se a publicação é pública e se a conta não possui restrições.",
    failed:
      "Não foi possível processar este vídeo. Verifique se o link está correto e público.",
  },
  en: {
    unavailable:
      "Could not extract a download stream for this Reel. Make sure the post is public and has no account restrictions.",
    failed:
      "Unable to process this video. Please check that the link is valid and public.",
  },
} as const;

export class ProcessingManager {
  private instagramProvider: VideoProvider;
  private facebookProvider: VideoProvider;

  constructor() {
    this.instagramProvider = new InstagramProvider();
    this.facebookProvider = new FacebookProvider();
  }

  getProviderForPlatform(platform: "instagram" | "facebook"): VideoProvider {
    return platform === "instagram" ? this.instagramProvider : this.facebookProvider;
  }

  async processUrl(
    url: string,
    platform: "instagram" | "facebook",
    lang: ValidationLang = "pt"
  ): Promise<{
    success: boolean;
    jobId: string;
    platform: "instagram" | "facebook";
    video?: {
      title: string | null;
      thumbnail: string | null;
      thumbnailSig?: string | null;
      duration: number | null;
      outputFormat: string;
      downloadUrl?: string;
      downloadSig?: string;
      options?: Array<{ url: string; sig: string; quality?: string; format?: string }>;
    };
    error?: {
      code: string;
      message: string;
    };
  }> {
    const provider = this.getProviderForPlatform(platform);
    const urlHash = sha256(url);
    const jobId = `job_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const expiresAt = new Date(Date.now() + 24 * 3600 * 1000);
    const msgs = ERROR_MESSAGES[lang] || ERROR_MESSAGES.pt;

    try {
      const [metadata, downloadOptions] = await Promise.all([
        provider.getMetadata(url),
        provider.getDownloadOptions(url),
      ]);

      const hasDownload = downloadOptions.length > 0;
      const primaryDownload = hasDownload ? downloadOptions[0] : null;

      try {
        let platformRecord = await prisma.platform.findUnique({
          where: { slug: platform },
        });

        if (!platformRecord) {
          platformRecord = await prisma.platform.create({
            data: {
              name: platform === "instagram" ? "Instagram" : "Facebook",
              slug: platform,
            },
          });
        }

        await prisma.processingJob.create({
          data: {
            id: jobId,
            platformId: platformRecord.id,
            sourceUrlHash: urlHash,
            status: hasDownload ? "COMPLETED" : "UNAVAILABLE",
            providerName: provider.name,
            videoTitle: metadata.title,
            thumbnailUrl: metadata.thumbnail,
            videoDuration: metadata.duration,
            outputFormat: primaryDownload?.format || "MP4",
            downloadUrl: primaryDownload?.url || null,
            downloadAvailable: hasDownload,
            expiresAt,
          },
        });
      } catch (dbErr) {
        console.warn("DB logging bypassed:", dbErr instanceof Error ? dbErr.message : dbErr);
      }

      if (!hasDownload) {
        return {
          success: false,
          jobId,
          platform,
          error: {
            code: "DOWNLOAD_UNAVAILABLE",
            message: msgs.unavailable,
          },
        };
      }

      const signedOptions = downloadOptions.map((opt) => ({
        url: opt.url,
        sig: signDownloadPayload(jobId, opt.url),
        quality: opt.quality,
        format: opt.format,
      }));

      const primarySig = primaryDownload ? signDownloadPayload(jobId, primaryDownload.url) : undefined;
      const thumbSig = metadata.thumbnail ? signDownloadPayload(jobId, metadata.thumbnail) : null;

      return {
        success: true,
        jobId,
        platform,
        video: {
          title: metadata.title || (platform === "instagram" ? "Instagram Reel" : "Facebook Reel"),
          thumbnail: metadata.thumbnail,
          thumbnailSig: thumbSig,
          duration: metadata.duration,
          outputFormat: primaryDownload?.format || "MP4",
          downloadUrl: primaryDownload?.url,
          downloadSig: primarySig,
          options: signedOptions,
        },
      };
    } catch (error) {
      console.error("ProcessingManager failure:", error);
      return {
        success: false,
        jobId,
        platform,
        error: {
          code: "PROCESSING_FAILED",
          message: msgs.failed,
        },
      };
    }
  }
}

export const processingManager = new ProcessingManager();
