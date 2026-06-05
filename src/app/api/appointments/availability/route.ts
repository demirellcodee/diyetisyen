import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  if (!date) {
    return NextResponse.json({ error: "Tarih gerekli" }, { status: 400 });
  }

  const db = getDb();
  const booked = db
    .prepare(
      "SELECT time FROM appointments WHERE date = ? AND status != 'cancelled'"
    )
    .all(date) as { time: string }[];

  return NextResponse.json(booked.map((b) => b.time));
}
