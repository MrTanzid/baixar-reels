import { NextRequest, NextResponse } from "next/server";
import { validateAndParseUrl, type ValidationLang } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { sha256 } from "@/lib/security";
import { processingManager } from "@/providers/manager";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const lang: ValidationLang = body.lang === "en" ? "en" : "pt";

    // 1. IP extraction and Rate Limiting
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";
    const ipHash = sha256(ip);

    const rateLimit = await checkRateLimit(ipHash, 25, 60 * 1000);
    if (!rateLimit.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "RATE_LIMITED",
            message:
              lang === "en"
                ? "Too many requests. Please try again in a few minutes."
                : "Muitas solicitações. Tente novamente em alguns minutos.",
          },
        },
        { status: 429 }
      );
    }

    const rawUrl = body.url;
    if (!rawUrl || typeof rawUrl !== "string") {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_URL",
            message: lang === "en" ? "Paste a link to continue." : "Cole um link para continuar.",
          },
        },
        { status: 400 }
      );
    }

    // 2. Strict validation & Platform detection
    const validation = validateAndParseUrl(rawUrl, lang);
    if (!validation.isValid || !validation.platform || !validation.cleanUrl) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message:
              validation.errorMessage ||
              (lang === "en" ? "The entered URL is not valid." : "O link inserido não é válido."),
          },
        },
        { status: 400 }
      );
    }

    // 3. Processing via Manager
    const result = await processingManager.processUrl(
      validation.cleanUrl,
      validation.platform,
      lang
    );

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          jobId: result.jobId,
          platform: result.platform,
          error: result.error,
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      jobId: result.jobId,
      platform: result.platform,
      status: "completed",
      video: result.video,
    });
  } catch (error) {
    console.error("Resolve route error:", error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "SERVER_ERROR",
          message: "Serviço temporariamente indisponível.",
        },
      },
      { status: 500 }
    );
  }
}
