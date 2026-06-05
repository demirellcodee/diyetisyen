import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export const runtime = "nodejs";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAdmin = await requireAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const { approved, hidden } = body;
  const db = getDb();

  if (approved !== undefined) {
    db.prepare("UPDATE reviews SET approved = ? WHERE id = ?").run(
      approved ? 1 : 0,
      id
    );
  }

  if (hidden !== undefined) {
    db.prepare("UPDATE reviews SET hidden = ? WHERE id = ?").run(
      hidden ? 1 : 0,
      id
    );
  }

  return NextResponse.json({ success: true });
}
