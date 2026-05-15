import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const machines = await prisma.machine.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      farm: {
        include: { producer: true },
      },
    },
  });

  return NextResponse.json({
    machines: machines.map((machine) => ({
      id: machine.id,
      name: `${machine.brand} ${machine.model}`,
      type: machine.type,
      year: machine.year,
      currentHours: Number(machine.currentHours),
      farm: machine.farm.name,
      producer: machine.farm.producer.name,
    })),
  });
}
