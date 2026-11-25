import crypto from "crypto";

// Compute SHA-256 hash for privacy (IPs and raw URLs)
export function sha256(input: string): string {
  return crypto.createHash("sha256").update(input.trim().toLowerCase()).digest("hex");
}

// SSRF checks to block private, link-local, loopback and non-routable targets
export function isPrivateOrReservedHost(hostname: string): boolean {
  const host = hostname.toLowerCase().trim();

  // Localhost aliases
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host === "0.0.0.0" ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".localhost")
  ) {
    return true;
  }

  // IPv4 regex check for private ranges
  const ipv4Regex = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
  const match = host.match(ipv4Regex);

  if (match) {
    const [, b1, b2] = match.map(Number);

    // 10.0.0.0 - 10.255.255.255
    if (b1 === 10) return true;
    // 127.0.0.0 - 127.255.255.255
    if (b1 === 127) return true;
    // 169.254.0.0 - 169.254.255.255 (Link-local)
    if (b1 === 169 && b2 === 254) return true;
    // 172.16.0.0 - 172.31.255.255
    if (b1 === 172 && b2 >= 16 && b2 <= 31) return true;
    // 192.168.0.0 - 192.168.255.255
    if (b1 === 192 && b2 === 168) return true;
    // 0.0.0.0/8
    if (b1 === 0) return true;
  }

  // IPv6 unique local or link local
  if (host.startsWith("fe80:") || host.startsWith("fc00:") || host.startsWith("fd00:")) {
    return true;
  }

  return false;
}

// Get signing secret from environment with deterministic fallback for stateless dev/build
function getSigningSecret(): string {
  return (
    process.env.DOWNLOAD_SIGNING_SECRET ||
    process.env.DATABASE_URL ||
    "baixarreels_secret_key"
  );
}

// Generate HMAC signature binding a jobId and an upstream media URL
export function signDownloadPayload(jobId: string, targetUrl: string): string {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(`${jobId}:${targetUrl}`)
    .digest("hex");
}

export function verifyDownloadPayload(
  jobId: string,
  targetUrl: string,
  signature: string
): boolean {
  if (!jobId || !targetUrl || !signature) return false;
  try {
    const expected = signDownloadPayload(jobId, targetUrl);
    const sigBuf = Buffer.from(signature, "utf-8");
    const expBuf = Buffer.from(expected, "utf-8");
    if (sigBuf.length !== expBuf.length) return false;
    return crypto.timingSafeEqual(sigBuf, expBuf);
  } catch {
    return false;
  }
}

// Generate secure signed tokens for temporary download links
export function generateSignedDownloadToken(jobId: string, secret = getSigningSecret()): string {
  const expiresAt = Date.now() + 3600 * 1000; // 1 hour
  const payload = `${jobId}:${expiresAt}`;
  const signature = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return Buffer.from(`${payload}:${signature}`).toString("base64url");
}

export function verifySignedDownloadToken(
  token: string,
  secret = "baixarreels_secret_key"
): { valid: boolean; jobId?: string; expired?: boolean } {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf-8");
    const [jobId, expiresAtStr, signature] = decoded.split(":");

    if (!jobId || !expiresAtStr || !signature) {
      return { valid: false };
    }

    const expiresAt = parseInt(expiresAtStr, 10);
    if (isNaN(expiresAt) || Date.now() > expiresAt) {
      return { valid: false, expired: true };
    }

    const expected = crypto.createHmac("sha256", secret).update(`${jobId}:${expiresAt}`).digest("hex");

    if (crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
      return { valid: true, jobId };
    }
  } catch {
    // Malformed token
  }

  return { valid: false };
}

