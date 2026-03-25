export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import { Draw } from "@/models/Draw";

export async function GET() {
  await connectToDatabase();
  try {
    const latestDraw = await Draw.findOne().sort({ drawNumber: -1 });
    return NextResponse.json(latestDraw || null);
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
