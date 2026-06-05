import { NextRequest, NextResponse } from "next/server";
import { getDb, type BlogPost } from "@/lib/db";
import { slugify } from "@/lib/utils";
import { requireAdmin } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  const db = getDb();
  const posts = db
    .prepare("SELECT * FROM blog_posts ORDER BY created_at DESC")
    .all() as BlogPost[];
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  const isAdmin = await requireAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
  }

  const body = await request.json();
  const { title, excerpt, content, category, image } = body;

  if (!title || !content || !category) {
    return NextResponse.json({ error: "Eksik alanlar" }, { status: 400 });
  }

  const slug = slugify(title);
  const db = getDb();

  try {
    const result = db
      .prepare(
        `INSERT INTO blog_posts (title, slug, excerpt, content, category, image)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(title, slug, excerpt || "", content, category, image || "");

    const post = db
      .prepare("SELECT * FROM blog_posts WHERE id = ?")
      .get(result.lastInsertRowid) as BlogPost;

    return NextResponse.json(post, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Slug zaten mevcut" }, { status: 409 });
  }
}
