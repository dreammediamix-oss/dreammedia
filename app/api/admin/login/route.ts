import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { authenticateAdmin, createAdminSession } from "@/lib/auth";
import { ADMIN_COOKIE, JWT_MAX_AGE } from "@/lib/constants";
import { loginSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 400 });
    }

    const admin = await authenticateAdmin(parsed.data.email, parsed.data.password);

    if (!admin) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const token = await createAdminSession(admin);
    const store = await cookies();

    store.set(ADMIN_COOKIE, token, {
      httpOnly: true,
      maxAge: JWT_MAX_AGE,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/"
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
