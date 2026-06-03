import bcrypt from "bcryptjs";
import { JWTPayload, SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, JWT_MAX_AGE } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? "dreammedia-dev-secret");

type AdminToken = JWTPayload & {
  adminId: string;
  email: string;
  name: string;
};

export async function createAdminSession(admin: { id: string; email: string; name: string }) {
  return new SignJWT({
    adminId: admin.id,
    email: admin.email,
    name: admin.name
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${JWT_MAX_AGE}s`)
    .sign(secret);
}

export async function verifySession(token: string) {
  const result = await jwtVerify<AdminToken>(token, secret);
  return result.payload;
}

export async function getAdminSession() {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;

  if (!token) {
    return null;
  }

  try {
    return await verifySession(token);
  } catch {
    return null;
  }
}

export async function requireAdminSession() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}

export async function requireAdminApiSession() {
  const session = await getAdminSession();

  if (!session) {
    throw new Error("UNAUTHORIZED");
  }

  return session;
}

export async function authenticateAdmin(email: string, password: string) {
  let admin = await prisma.admin.findUnique({ where: { email } });

  if (!admin) {
    const envEmail = process.env.ADMIN_EMAIL;
    const envPassword = process.env.ADMIN_PASSWORD;

    if (email === envEmail && password === envPassword) {
      admin = await prisma.admin.create({
        data: {
          email,
          name: "DreamMedia Admin",
          passwordHash: await bcrypt.hash(password, 10)
        }
      });
    }
  }

  if (!admin) {
    return null;
  }

  const isValid = await bcrypt.compare(password, admin.passwordHash);
  return isValid ? admin : null;
}
