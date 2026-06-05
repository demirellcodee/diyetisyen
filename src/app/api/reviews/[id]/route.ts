import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export const runtime = "nodejs";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { content, editToken } = body;

  if (!content) {
    return NextResponse.json({ error: "Yorum boş olamaz" }, { status: 400 });
  }

  const db = getDb();
  const review = db
    .prepare("SELECT edit_token FROM reviews WHERE id = ?")
    .get(id) as { edit_token: string } | undefined;

  if (!review || review.edit_token !== editToken) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 403 });
  }

  db.prepare("UPDATE reviews SET content = ?, approved = 0 WHERE id = ?").run(
    content,
    id
  );

  return NextResponse.json({ success: true, message: "Yorum güncellendi, onay bekliyor" });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = getDb();
  const isAdmin = await requireAdmin();

  if (isAdmin) {
    db.prepare("DELETE FROM reviews WHERE id = ?").run(id);
    return NextResponse.json({ success: true });
  }

  const { searchParams } = new URL(request.url);
  const editToken = searchParams.get("token");

  const review = db
    .prepare("SELECT edit_token FROM reviews WHERE id = ?")
    .get(id) as { edit_token: string } | undefined;

  if (!review || review.edit_token !== editToken) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 403 });
  }

  db.prepare("DELETE FROM reviews WHERE id = ?").run(id);
  return NextResponse.json({ success: true });
}
