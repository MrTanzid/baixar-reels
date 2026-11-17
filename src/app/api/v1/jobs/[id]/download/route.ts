import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { extractMediaDetails } from "@/lib/media-helper";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(req.url);
    const requestedFormat = (searchParams.get("format") || "mp4").toLowerCase();
    const customUrl = searchParams.get("url");

    let targetUrl: string | null = customUrl || null;
    let platform = "reel";
    let isOutputFormatJpg = false;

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

        // Log download event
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
      // Fallback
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

    const details = extractMediaDetails(targetUrl);
    const isImage = isOutputFormatJpg || (details.isImage && !details.isVideo);

    const ext = isImage
      ? "jpg"
      : requestedFormat === "mp3"
      ? "mp3"
      : "mp4";

    const filename = `baixarreels-${platform}-${id}.${ext}`;

    // Stream the remote file directly to the client with forced attachment header
    try {
      const upstreamRes = await fetch(targetUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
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
          contentType = isImage
            ? "image/jpeg"
            : ext === "mp3"
            ? "audio/mpeg"
            : "video/mp4";
        }

        const headers = new Headers();
        headers.set("Content-Type", contentType);
        headers.set(
          "Content-Disposition",
          `attachment; filename="${filename}"`
        );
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

    // Fallback: 302 redirect if streaming was interrupted
    const response = NextResponse.redirect(targetUrl, 302);
    response.headers.set(
      "Content-Disposition",
      `attachment; filename="${filename}"`
    );
    return response;
  } catch (error) {
    console.error("Download route error:", error);
    return NextResponse.json(
      { success: false, error: "Não foi possível iniciar o download." },
      { status: 500 }
    );
  }
}
