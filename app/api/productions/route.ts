import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const productions = await prisma.production.findMany({
    orderBy: [{ highlighted: "desc" }, { createdAt: "desc" }]
  });

  return NextResponse.json(productions);
}
