import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    message: "Use /api/submissions to upload scripts together with submission data."
  });
}
