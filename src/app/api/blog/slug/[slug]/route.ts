import { NextRequest, NextResponse } from "next/server";
import { getDb, type BlogPost } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const db = getDb();
  const post = db
    .prepare("SELECT * FROM blog_posts WHERE slug = ?")
    .get(slug) as BlogPost | undefined;

  if (!post) {
    return NextResponse.json({ error: "Yazı bulunamadı" }, { status: 404 });
  }

  return NextResponse.json(post);
}
