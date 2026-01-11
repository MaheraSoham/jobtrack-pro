import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET: fetch all applications
export async function GET() {
  const applications = await prisma.application.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(applications);
}

// POST: create new application
export async function POST(request) {
  const body = await request.json();
  const { company, role, status } = body;

  if (!company || !role || !status) {
    return NextResponse.json(
      { error: "All fields required" },
      { status: 400 }
    );
  }

  const application = await prisma.application.create({
    data: { company, role, status },
  });

  return NextResponse.json(application);
}

// DELETE: delete application by id
export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { error: "ID is required" },
      { status: 400 }
    );
  }

  await prisma.application.delete({
    where: { id: Number(id) },
  });

  return NextResponse.json({ success: true });
}
