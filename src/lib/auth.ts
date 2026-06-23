import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "crypto";

const COOKIE = "aek_admin";
const SECRET = process.env.AUTH_SECRET || "dev-insecure-secret";

function sessionToken(): string {
  return crypto.createHmac("sha256", SECRET).update("admin-session-v1").digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (expected.length === 0) return false;
  return safeEqual(input, expected);
}

export function isAuthed(): boolean {
  const value = cookies().get(COOKIE)?.value;
  if (!value) return false;
  return safeEqual(value, sessionToken());
}

export function setSession(): void {
  cookies().set(COOKIE, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 gün
  });
}

export function clearSession(): void {
  cookies().set(COOKIE, "", { path: "/", maxAge: 0 });
}

export function requireAuth(): void {
  if (!isAuthed()) redirect("/admin/login");
}
