import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const parts = await prisma.part.findMany({
    orderBy: { createdAt: "desc" },
    include: { stockItems: true },
  });

  return NextResponse.json({
    parts: parts.map((part) => ({
      id: part.id,
      name: part.name,
      code: part.code,
      category: part.category,
      compatibleMachine: part.compatibleMachine,
      usefulLifeHours: part.usefulLifeHours,
      stockQuantity: part.stockItems.reduce((total, item) => total + item.quantity, 0),
    })),
  });
}
