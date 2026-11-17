export interface MediaDetails {
  isVideo: boolean;
  isImage: boolean;
  directUrl: string;
  cleanFilename: string;
}

export function extractMediaDetails(url: string, filename?: string): MediaDetails {
  let isVideo = false;
  let isImage = false;
  let directUrl = url || "";
  let cleanFilename = filename || "";

  // Check if URL contains a JWT token (snapcdn / yt1s / snapsave style)
  const tokenMatch = url.match(/[?&]token=([^&]+)/);
  if (tokenMatch) {
    try {
      const parts = tokenMatch[1].split(".");
      if (parts.length >= 2) {
        const payloadStr = Buffer.from(
          parts[1].replace(/-/g, "+").replace(/_/g, "/"),
          "base64"
        ).toString("utf8");
        const payload = JSON.parse(payloadStr);
        if (payload.url) directUrl = payload.url;
        if (payload.filename) cleanFilename = payload.filename;
      }
    } catch {
      // ignore token parse errors
    }
  }

  const checkStr = `${url} ${directUrl} ${cleanFilename}`.toLowerCase();

  if (
    checkStr.includes(".mp4") ||
    checkStr.includes("/v/t50.") ||
    checkStr.includes("video_versions") ||
    checkStr.includes(".mov") ||
    checkStr.includes(".webm") ||
    checkStr.includes(".m4v")
  ) {
    isVideo = true;
  }

  if (
    checkStr.includes(".jpg") ||
    checkStr.includes(".jpeg") ||
    checkStr.includes(".png") ||
    checkStr.includes(".webp") ||
    checkStr.includes("dst-jpg") ||
    checkStr.includes("cover_frame") ||
    checkStr.includes("/photo") ||
    checkStr.includes("/v/t51.")
  ) {
    isImage = true;
  }

  // If both flagged, check if filename or directUrl confirms it is specifically an MP4 video
  if (
    isVideo &&
    (cleanFilename.endsWith(".mp4") ||
      directUrl.includes(".mp4") ||
      directUrl.includes("/v/t50.") ||
      cleanFilename.includes("video"))
  ) {
    isImage = false;
  }

  return { isVideo, isImage, directUrl, cleanFilename };
}
