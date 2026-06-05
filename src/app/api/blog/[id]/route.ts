import { NextRequest, NextResponse } from "next/server";
import { getDb, type BlogPost } from "@/lib/db";
import { slugify } from "@/lib/utils";
import { requireAdmin } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = getDb();
  const post = db
    .prepare("SELECT * FROM blog_posts WHERE id = ?")
    .get(id) as BlogPost | undefined;

  if (!post) {
    return NextResponse.json({ error: "Yazı bulunamadı" }, { status: 404 });
  }

  return NextResponse.json(post);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAdmin = await requireAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const { title, excerpt, content, category, image } = body;
  const slug = slugify(title);
  const db = getDb();

  db.prepare(
    `UPDATE blog_posts SET title=?, slug=?, excerpt=?, content=?, category=?, image=?, updated_at=datetime('now')
     WHERE id=?`
  ).run(title, slug, excerpt, content, category, image, id);

  const post = db
    .prepare("SELECT * FROM blog_posts WHERE id = ?")
    .get(id) as BlogPost;

  return NextResponse.json(post);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAdmin = await requireAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
  }

  const { id } = await params;
  const db = getDb();
  db.prepare("DELETE FROM blog_posts WHERE id = ?").run(id);

  return NextResponse.json({ success: true });
}
