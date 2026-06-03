import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    await requireAdminApiSession();

    const [totalSubmissions, pendingReviews, approvedScripts, rejectedScripts] = await Promise.all([
      prisma.scriptSubmission.count(),
      prisma.scriptSubmission.count({
        where: {
          status: {
            in: ["SUBMITTED", "UNDER_REVIEW"]
          }
        }
      }),
      prisma.scriptSubmission.count({
        where: { status: "SELECTED" }
      }),
      prisma.scriptSubmission.count({
        where: { status: "REJECTED" }
      })
    ]);

    return NextResponse.json({
      totalSubmissions,
      pendingReviews,
      approvedScripts,
      rejectedScripts
    });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    console.error(error);
    return NextResponse.json({ error: "Unable to fetch stats." }, { status: 500 });
  }
}
