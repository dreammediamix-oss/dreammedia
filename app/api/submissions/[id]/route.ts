import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { reviewUpdateSchema } from "@/lib/validations";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await requireAdminApiSession();
    const body = await request.json();
    const parsed = reviewUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid review update." }, { status: 400 });
    }

    const { id } = params;

    await prisma.scriptSubmission.update({
      where: { id },
      data: {
        status: parsed.data.status
      }
    });

    if (parsed.data.note?.trim()) {
      await prisma.reviewNote.create({
        data: {
          note: parsed.data.note.trim(),
          submissionId: id,
          adminId: session.adminId
        }
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    console.error(error);
    return NextResponse.json({ error: "Unable to update submission." }, { status: 500 });
  }
}
