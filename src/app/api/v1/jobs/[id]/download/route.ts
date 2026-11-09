import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(req.url);
    const format = searchParams.get("format") === "mp3" ? "mp3" : "mp4";

    let targetUrl: string | null = null;
    let platform = "reel";

    try {
      const job = await prisma.processingJob.findUnique({
        where: { id },
        include: { platform: true },
      });

      if (job && job.downloadUrl) {
        targetUrl = job.downloadUrl;
        platform = job.platform.slug;

        // Log download event
        await prisma.downloadEvent.create({
          data: {
            jobId: job.id,
            downloadStatus: "SUCCESS",
          },
        }).catch(() => null);
      }
    } catch {
      // Fallback
    }

    if (!targetUrl) {
      return NextResponse.json(
        {
          success: false,
          error: "Link de download expirado ou não encontrado. Por favor, cole o link novamente na página inicial.",
        },
        { status: 404 }
      );
    }

    // Redirect to direct delivery stream with filename header
    const response = NextResponse.redirect(targetUrl, 302);
    response.headers.set(
      "Content-Disposition",
      `attachment; filename="baixarreels-${platform}-${id}.${format}"`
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

