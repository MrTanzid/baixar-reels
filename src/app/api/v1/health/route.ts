import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const uptime = process.uptime();
  let dbStatus = "ok";

  try {
    // Quick DB connectivity check
    await prisma.$queryRaw`SELECT 1`;
  } catch {
    dbStatus = "unavailable";
  }

  return NextResponse.json({
    status: "ok",
    version: "1.0.0",
    service: "BaixarReels API",
    timestamp: new Date().toISOString(),
    uptime: Math.floor(uptime),
    database: dbStatus,
  });
}

