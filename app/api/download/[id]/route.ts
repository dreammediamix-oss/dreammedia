import { readFile } from "fs/promises";
import { NextResponse } from "next/server";
import path from "path";
import { requireAdminApiSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { resolveUploadPath } from "@/lib/upload";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdminApiSession();

    const url = new URL(request.url);
    const fileType = url.searchParams.get("file");
    const { id } = params;

    const submission = await prisma.scriptSubmission.findUnique({
      where: { id }
    });

    if (!submission) {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }

    const fileUrl =
      fileType === "moodboard" ? submission.moodboardUrl : submission.pdfUrl;

    if (!fileUrl) {
      return NextResponse.json({ error: "File not found." }, { status: 404 });
    }

    const filePath = resolveUploadPath(fileUrl);
    const fileBuffer = await readFile(filePath);
    const filename = path.basename(filePath);
    const extension = path.extname(filename).toLowerCase();
    const contentType =
      extension === ".pdf"
        ? "application/pdf"
        : extension === ".png"
          ? "image/png"
          : extension === ".jpg" || extension === ".jpeg"
            ? "image/jpeg"
            : extension === ".webp"
              ? "image/webp"
              : "application/octet-stream";

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${filename}"`
      }
    });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    console.error(error);
    return NextResponse.json({ error: "Unable to download file." }, { status: 500 });
  }
}
