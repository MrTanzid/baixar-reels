import { isPrivateOrReservedHost } from "./security";

export type PlatformSlug = "instagram" | "facebook";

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

export function validateAndParseUrl(rawUrl: string): ValidationResult {
  const trimmed = rawUrl.trim();

  // 1. Empty check
  if (!trimmed) {
    return {
      isValid: false,
      errorMessage: "Cole um link para continuar.",
    };
  }

  // 2. Format validation
  let parsed: URL;
  try {
    const formatted = trimmed.startsWith("http://") || trimmed.startsWith("https://")
      ? trimmed
      : `https://${trimmed}`;
    parsed = new URL(formatted);
  } catch {
    return {
      isValid: false,
      errorMessage: "O link inserido não é válido.",
    };
  }

  // 3. Scheme check (HTTPS preferred, HTTP allowed for redirects)
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return {
      isValid: false,
      errorMessage: "O link inserido não é válido.",
    };
  }

  // 4. Hostname check & SSRF defense
  const host = parsed.hostname.toLowerCase();

  // Block private/reserved/internal IP and localhost
  if (isPrivateOrReservedHost(host)) {
    return {
      isValid: false,
      errorMessage: "O link inserido não é válido.",
    };
  }

  // 5. Match exact allowed hosts (prevent substring attacks like instagram.com.attacker.com)
  const isInstagram = ALLOWED_INSTAGRAM_HOSTS.has(host);
  const isFacebook = ALLOWED_FACEBOOK_HOSTS.has(host);

  if (!isInstagram && !isFacebook) {
    return {
      isValid: false,
      errorMessage: "Plataforma não suportada.",
    };
  }

  const pathname = parsed.pathname.toLowerCase();

  // 6. Platform-specific path validation
  if (isInstagram) {
    // Valid Instagram Reel paths: /reel/, /reels/, /p/
    const isValidPath =
      pathname.startsWith("/reel/") ||
      pathname.startsWith("/reels/") ||
      pathname.startsWith("/p/");

    if (!isValidPath && pathname === "/") {
      return {
        isValid: false,
        errorMessage: "Insira o link direto para um Reel do Instagram.",
      };
    }

    return {
      isValid: true,
      platform: "instagram",
      // Clean query parameters to avoid tracking tokens while keeping clean path
      cleanUrl: `https://${parsed.host}${parsed.pathname}`,
    };
  }

  if (isFacebook) {
    // Valid Facebook Reel & Video paths: /reel/, /reels/, /share/, /watch, fb.watch
    const isFbWatch = host === "fb.watch";
    const isValidPath =
      isFbWatch ||
      pathname.startsWith("/reel/") ||
      pathname.startsWith("/reels/") ||
      pathname.startsWith("/share/") ||
      pathname.startsWith("/watch") ||
      pathname.startsWith("/videos/");

    if (!isValidPath && pathname === "/") {
      return {
        isValid: false,
        errorMessage: "Insira o link direto para um Reel do Facebook.",
      };
    }

    return {
      isValid: true,
      platform: "facebook",
      cleanUrl: isFbWatch
        ? `https://${parsed.host}${parsed.pathname}`
        : `https://${parsed.host}${parsed.pathname}`,
    };
  }

  return {
    isValid: false,
    errorMessage: "Plataforma não suportada.",
  };
}

