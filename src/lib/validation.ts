import { isPrivateOrReservedHost } from "./security";

export type PlatformSlug = "instagram" | "facebook";
export type ValidationLang = "pt" | "en";

export interface ValidationResult {
  isValid: boolean;
  platform?: PlatformSlug;
  cleanUrl?: string;
  errorMessage?: string;
}

// Strict allowlist of domains
const ALLOWED_INSTAGRAM_HOSTS = new Set([
  "instagram.com",
  "www.instagram.com",
  "instagr.am",
]);

const ALLOWED_FACEBOOK_HOSTS = new Set([
  "facebook.com",
  "www.facebook.com",
  "m.facebook.com",
  "web.facebook.com",
  "fb.watch",
]);

const MESSAGES = {
  pt: {
    empty: "Cole um link para continuar.",
    invalid: "O link inserido não é válido.",
    unsupported: "Plataforma não suportada.",
    instagramDirect: "Insira o link direto para um Reel ou post do Instagram.",
    facebookDirect: "Insira o link direto para um Reel ou vídeo do Facebook.",
  },
  en: {
    empty: "Paste a link to continue.",
    invalid: "The entered URL is not valid.",
    unsupported: "Unsupported platform. Use an Instagram or Facebook link.",
    instagramDirect: "Enter a direct link to an Instagram Reel or post.",
    facebookDirect: "Enter a direct link to a Facebook Reel or video.",
  },
} as const;

export function validateAndParseUrl(
  rawUrl: string,
  lang: ValidationLang = "pt"
): ValidationResult {
  const msg = MESSAGES[lang] || MESSAGES.pt;
  const trimmed = rawUrl.trim();

  // 1. Empty check
  if (!trimmed) {
    return {
      isValid: false,
      errorMessage: msg.empty,
    };
  }

  // 2. Format validation
  let parsed: URL;
  try {
    const formatted =
      trimmed.startsWith("http://") || trimmed.startsWith("https://")
        ? trimmed
        : `https://${trimmed}`;
    parsed = new URL(formatted);
  } catch {
    return {
      isValid: false,
      errorMessage: msg.invalid,
    };
  }

  // 3. Scheme check (HTTPS preferred, HTTP allowed for redirects)
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return {
      isValid: false,
      errorMessage: msg.invalid,
    };
  }

  // 4. Hostname check & SSRF defense
  const host = parsed.hostname.toLowerCase();

  // Block private/reserved/internal IP and localhost
  if (isPrivateOrReservedHost(host)) {
    return {
      isValid: false,
      errorMessage: msg.invalid,
    };
  }

  // 5. Match exact allowed hosts (prevent substring attacks like instagram.com.attacker.com)
  const isInstagram = ALLOWED_INSTAGRAM_HOSTS.has(host);
  const isFacebook = ALLOWED_FACEBOOK_HOSTS.has(host);

  if (!isInstagram && !isFacebook) {
    return {
      isValid: false,
      errorMessage: msg.unsupported,
    };
  }

  const pathname = parsed.pathname.toLowerCase();

  // 6. Platform-specific path validation
  if (isInstagram) {
    // Valid Instagram media paths: /reel/, /reels/, /p/, /tv/, or /{user}/reel/
    const isValidPath =
      pathname.startsWith("/reel/") ||
      pathname.startsWith("/reels/") ||
      pathname.startsWith("/p/") ||
      pathname.startsWith("/tv/") ||
      /^\/[^/]+\/(reel|reels|p)\/[^/]+/.test(pathname);

    if (!isValidPath) {
      return {
        isValid: false,
        errorMessage: msg.instagramDirect,
      };
    }

    return {
      isValid: true,
      platform: "instagram",
      cleanUrl: `https://${parsed.host}${parsed.pathname}`,
    };
  }

  if (isFacebook) {
    // Valid Facebook Reel & Video paths: /reel/, /reels/, /share/r/, /share/v/, /watch, /videos/, fb.watch
    const isFbWatch = host === "fb.watch" && pathname.length > 1;
    const isValidPath =
      isFbWatch ||
      pathname.startsWith("/reel/") ||
      pathname.startsWith("/reels/") ||
      pathname.startsWith("/share/r/") ||
      pathname.startsWith("/share/v/") ||
      pathname.startsWith("/share/") ||
      pathname.startsWith("/watch") ||
      pathname.includes("/videos/");

    if (!isValidPath) {
      return {
        isValid: false,
        errorMessage: msg.facebookDirect,
      };
    }

    // Preserve ?v= on /watch URLs while stripping tracking params (fbclid, utm_*, etc.)
    const videoId = parsed.searchParams.get("v");
    const cleanSearch =
      pathname.startsWith("/watch") && videoId ? `?v=${encodeURIComponent(videoId)}` : "";

    return {
      isValid: true,
      platform: "facebook",
      cleanUrl: `https://${parsed.host}${parsed.pathname}${cleanSearch}`,
    };
  }

  return {
    isValid: false,
    errorMessage: msg.unsupported,
  };
}
