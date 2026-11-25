import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { extractMediaDetails } from "@/lib/media-helper";
import { isPrivateOrReservedHost, verifyDownloadPayload } from "@/lib/security";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(req.url);
    const requestedFormat = (searchParams.get("format") || "mp4").toLowerCase();
    const customUrl = searchParams.get("url");
    const sig = searchParams.get("sig");

    let targetUrl: string | null = null;
    let platform = "reel";
    let isOutputFormatJpg = false;

    // 1. Validate signed customUrl when provided (prevents SSRF & Open Redirect)
    if (customUrl) {
      if (!sig || !verifyDownloadPayload(id, customUrl, sig)) {
        return NextResponse.json(
          {
            success: false,
            error: "Assinatura de download inválida ou expirada.",
          },
          { status: 403 }
        );
      }
      targetUrl = customUrl;
    }

    // 2. Consult Prisma job record (also serves as fallback when customUrl is omitted)
    try {
      const job = await prisma.processingJob.findUnique({
        where: { id },
        include: { platform: true },
      });

      if (job) {
        if (!targetUrl && job.downloadUrl) {
          targetUrl = job.downloadUrl;
        }
        platform = job.platform?.slug || "reel";
        isOutputFormatJpg = (job.outputFormat || "").toLowerCase().includes("jpg");

        await prisma.downloadEvent
          .create({
            data: {
              jobId: job.id,
              downloadStatus: "SUCCESS",
            },
          })
          .catch(() => null);
      }
    } catch {
      // Graceful fallback when DB is unavailable
    }

    if (!targetUrl) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Link de download expirado ou não encontrado. Por favor, cole o link novamente na página inicial.",
        },
        { status: 404 }
      );
    }

    // 3. Defense-in-depth URL & SSRF validation before upstream fetch/redirect
    let parsedTarget: URL;
    try {
      parsedTarget = new URL(targetUrl);
      if (
        (parsedTarget.protocol !== "https:" && parsedTarget.protocol !== "http:") ||
        isPrivateOrReservedHost(parsedTarget.hostname)
      ) {
        return NextResponse.json(
          { success: false, error: "URL de destino não permitida." },
          { status: 403 }
        );
      }
    } catch {
      return NextResponse.json(
        { success: false, error: "URL de destino inválida." },
        { status: 400 }
      );
    }

    const details = extractMediaDetails(targetUrl);
    const isImage =
      requestedFormat === "jpg" ||
      isOutputFormatJpg ||
      (details.isImage && !details.isVideo);

    const ext = isImage ? "jpg" : "mp4";
    const filename = `baixarreels-${platform}-${id}.${ext}`;

    // 4. Stream remote file with forced attachment header
    try {
      const upstreamRes = await fetch(parsedTarget.toString(), {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
          Referer:
            platform === "instagram"
              ? "https://www.instagram.com/"
              : "https://www.facebook.com/",
        },
        signal: AbortSignal.timeout(30000),
      });

      if (upstreamRes.ok && upstreamRes.body) {
        let contentType = upstreamRes.headers.get("content-type") || "";
        if (!contentType || contentType === "application/octet-stream") {
          contentType = isImage ? "image/jpeg" : "video/mp4";
        }

        const headers = new Headers();
        headers.set("Content-Type", contentType);
        headers.set("Content-Disposition", `attachment; filename="${filename}"`);
        headers.set("X-Content-Type-Options", "nosniff");
        const contentLength = upstreamRes.headers.get("content-length");
        if (contentLength) {
          headers.set("Content-Length", contentLength);
        }

        return new Response(upstreamRes.body, {
          status: 200,
          headers,
        });
      }
    } catch (streamErr) {
      console.warn("Direct stream proxy failed, falling back to 302 redirect:", streamErr);
    }

    // Safe fallback: 302 redirect only to verified signed URL
    const response = NextResponse.redirect(parsedTarget.toString(), 302);
    response.headers.set("Content-Disposition", `attachment; filename="${filename}"`);
    return response;
  } catch (error) {
    console.error("Download route error:", error);
    return NextResponse.json(
      { success: false, error: "Não foi possível iniciar o download." },
      { status: 500 }
    );
  }
}
