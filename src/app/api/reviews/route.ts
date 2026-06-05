import { NextRequest, NextResponse } from "next/server";
import { getDb, type Review } from "@/lib/db";
import { generateToken } from "@/lib/utils";
import { requireAdmin } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const isAdmin = await requireAdmin();
  const db = getDb();

  if (isAdmin) {
    const reviews = db
      .prepare("SELECT * FROM reviews ORDER BY created_at DESC")
      .all() as Review[];
    return NextResponse.json(reviews);
  }

  const reviews = db
    .prepare(
      "SELECT id, name, content, avatar, created_at FROM reviews WHERE approved = 1 AND hidden = 0 ORDER BY created_at DESC"
    )
    .all();
  return NextResponse.json(reviews);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, content, avatar } = body;

  if (!name || !content) {
    return NextResponse.json({ error: "Ad ve yorum zorunludur" }, { status: 400 });
  }

  const editToken = generateToken();
  const db = getDb();

  const result = db
    .prepare(
      `INSERT INTO reviews (name, email, content, avatar, edit_token)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(name, email || "", content, avatar || "", editToken);

  return NextResponse.json(
    { id: result.lastInsertRowid, editToken, message: "Yorumunuz onay bekliyor" },
    { status: 201 }
  );
}
