export interface VideoMetadata {
  title: string | null;
  thumbnail: string | null;
  duration: number | null;
  platform: "instagram" | "facebook";
  authorName?: string | null;
}

export interface DownloadOption {
  url: string;
  format: string; // e.g., "MP4"
  quality?: string; // e.g., "HD", "720p", "1080p"
  fileSize?: number;
}

export interface ProviderResolutionResult {
  metadata: VideoMetadata;
  downloadOptions: DownloadOption[];
  providerName: string;
}

export interface VideoProvider {
  readonly name: string;
  validateUrl(url: string): Promise<boolean>;
  getMetadata(url: string): Promise<VideoMetadata>;
  getDownloadOptions(url: string): Promise<DownloadOption[]>;
  getProviderStatus(): Promise<boolean>;
}

