import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  const isAdmin = await getAdminSession();
  return NextResponse.json({ authenticated: isAdmin });
}
