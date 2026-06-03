import { NextResponse } from "next/server";
import { submissionSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";
import { saveFile } from "@/lib/upload";
import { sendSubmissionConfirmationEmail } from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      directorName: String(formData.get("directorName") ?? ""),
      scriptTitle: String(formData.get("scriptTitle") ?? ""),
      genre: String(formData.get("genre") ?? ""),
      scriptDuration: String(formData.get("scriptDuration") ?? ""),
      synopsis: String(formData.get("synopsis") ?? ""),
      directorVision: String(formData.get("directorVision") ?? ""),
      pdf: formData.get("pdf"),
      moodboard: formData.get("moodboard")
    };

    const parsed = submissionSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid submission." },
        { status: 400 }
      );
    }

    const pdfUrl = await saveFile(parsed.data.pdf, "scripts");
    const moodboardUrl =
      parsed.data.moodboard && parsed.data.moodboard instanceof File && parsed.data.moodboard.size > 0
        ? await saveFile(parsed.data.moodboard, "moodboards")
        : null;

    const user = await prisma.user.upsert({
      where: { email: parsed.data.email },
      update: {
        fullName: parsed.data.fullName,
        phone: parsed.data.phone
      },
      create: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone
      }
    });

    const submission = await prisma.scriptSubmission.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        directorName: parsed.data.directorName,
        scriptTitle: parsed.data.scriptTitle,
        genre: parsed.data.genre,
        scriptDuration: parsed.data.scriptDuration,
        synopsis: parsed.data.synopsis,
        directorVision: parsed.data.directorVision,
        pdfUrl,
        moodboardUrl,
        userId: user.id
      }
    });

    try {
      await sendSubmissionConfirmationEmail({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        scriptTitle: parsed.data.scriptTitle,
        directorName: parsed.data.directorName
      });
    } catch (emailError) {
      console.error("Confirmation email failed", emailError);
    }

    return NextResponse.json({
      success: true,
      submissionId: submission.id
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Unable to submit script at this time." }, { status: 500 });
  }
}
