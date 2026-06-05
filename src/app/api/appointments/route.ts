import { NextRequest, NextResponse } from "next/server";
import { getDb, type Appointment } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  const isAdmin = await requireAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
  }

  const db = getDb();
  const appointments = db
    .prepare("SELECT * FROM appointments ORDER BY date DESC, time DESC")
    .all() as Appointment[];

  return NextResponse.json(appointments);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, phone, email, date, time, notes } = body;

  if (!name || !phone || !email || !date || !time) {
    return NextResponse.json({ error: "Eksik alanlar" }, { status: 400 });
  }

  const db = getDb();

  const existing = db
    .prepare(
      "SELECT id FROM appointments WHERE date = ? AND time = ? AND status != 'cancelled'"
    )
    .get(date, time);

  if (existing) {
    return NextResponse.json(
      { error: "Bu saat dolu, lütfen başka bir saat seçin" },
      { status: 409 }
    );
  }

  const result = db
    .prepare(
      `INSERT INTO appointments (name, phone, email, date, time, notes)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(name, phone, email, date, time, notes || "");

  return NextResponse.json(
    {
      id: result.lastInsertRowid,
      message: "Randevunuz alındı! Onay için sizinle iletişime geçilecektir.",
    },
    { status: 201 }
  );
}
