import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const predictions = await prisma.prediction.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      machine: true,
      part: true,
    },
  });

  return NextResponse.json({ predictions });
}
