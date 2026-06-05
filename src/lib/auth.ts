import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { getDb } from "./db";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "diyetisyen-secret"
);

export async function verifyPassword(password: string): Promise<boolean> {
  const db = getDb();
  const admin = db.prepare("SELECT password_hash FROM admin WHERE id = 1").get() as
    | { password_hash: string }
    | undefined;
  if (!admin) return false;
  return bcrypt.compare(password, admin.password_hash);
}

export async function createSession(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("24h")
    .sign(secret);
}

export async function verifySession(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, secret);
    return true;
  } catch {
    return false;
  }
}

export async function getAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  if (!token) return false;
  return verifySession(token);
}

export async function requireAdmin(): Promise<boolean> {
  const isAdmin = await getAdminSession();
  return isAdmin;
}
