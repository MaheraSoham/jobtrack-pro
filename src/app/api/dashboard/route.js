import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const total = await prisma.application.count();

  const interviews = await prisma.application.count({
    where: { status: "Interview" },
  });

  const offers = await prisma.application.count({
    where: { status: "Offer" },
  });

  return NextResponse.json({
    total,
    interviews,
    offers,
  });
}
