export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import { Draw } from "@/models/Draw";

export async function POST() {
  await connectToDatabase();
  try {
    // Generate 5 random numbers between 1 and 45
    const numbers = new Set<number>();
    while (numbers.size < 5) {
      numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    const winningNumbers = Array.from(numbers).sort((a, b) => a - b);

    // Get the latest draw number
    const latestDraw = await Draw.findOne().sort({ drawNumber: -1 });
    const drawNumber = latestDraw ? latestDraw.drawNumber + 1 : 1;

    const newDraw = await Draw.create({
      drawNumber,
      winningNumbers,
      status: "COMPLETED"
    });

    return NextResponse.json(newDraw);
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}

export async function GET() {
  await connectToDatabase();
  try {
    const draws = await Draw.find().sort({ drawNumber: -1 }).limit(10);
    return NextResponse.json(draws);
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
