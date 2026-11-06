import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { type = "feedback", email, message, url } = body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { success: false, error: { message: "A mensagem é obrigatória." } },
        { status: 400 }
      );
    }

    try {
      await prisma.feedbackReport.create({
        data: {
          type,
          email: email ? String(email).trim() : null,
          url: url ? String(url).trim() : null,
          message: String(message).trim(),
          status: "open",
        },
      });
    } catch {
      // In-memory/log fallback if DB is not initialized yet
      console.log("Feedback recorded:", { type, email, url, message });
    }

    return NextResponse.json({
      success: true,
      message: "Feedback recebido com sucesso.",
    });
  } catch (error) {
    console.error("Feedback route error:", error);
    return NextResponse.json(
      { success: false, error: { message: "Erro ao processar feedback." } },
      { status: 500 }
    );
  }
}

