import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, phone, email, message } = body;

  if (!name || !phone || !email || !message) {
    return NextResponse.json({ error: "Tüm alanları doldurun" }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: "Geçerli bir e-posta girin" }, { status: 400 });
  }

  const phoneRegex = /^[\d\s+()-]{10,}$/;
  if (!phoneRegex.test(phone)) {
    return NextResponse.json({ error: "Geçerli bir telefon girin" }, { status: 400 });
  }

  const db = getDb();
  db.prepare(
    "INSERT INTO contact_messages (name, phone, email, message) VALUES (?, ?, ?, ?)"
  ).run(name, phone, email, message);

  return NextResponse.json({ success: true, message: "Mesajınız gönderildi!" });
}
