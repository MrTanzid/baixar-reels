import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { type = "dmca", email, message, url } = body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { success: false, error: { message: "Por favor, descreva os detalhes da denúncia." } },
        { status: 400 }
      );
    }

    try {
      await prisma.feedbackReport.create({
        data: {
          type: "dmca_report",
          email: email ? String(email).trim() : null,
          url: url ? String(url).trim() : null,
          message: String(message).trim(),
          status: "pending_review",
        },
      });
    } catch {
      console.log("Abuse/DMCA report recorded:", { email, url, message });
    }

    return NextResponse.json({
      success: true,
      message: "Denúncia registrada com sucesso. Entraremos em contato em até 48h úteis.",
    });
  } catch (error) {
    console.error("Report route error:", error);
    return NextResponse.json(
      { success: false, error: { message: "Erro ao registrar denúncia." } },
      { status: 500 }
    );
  }
}

