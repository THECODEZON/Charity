import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import { Charity } from "@/models/Charity";

const DEFAULT_CHARITIES = [
  { name: "Green Earth Golf", description: "Planting a tree for every birdie hit by our members." },
  { name: "Youth Links", description: "Providing golf equipment and training to underprivileged youth." },
  { name: "Water For All", description: "Building clean water wells in developing nations." },
  { name: "Fairway Foundation", description: "Supporting veterans through therapeutic golf programs." },
];

export async function GET() {
  await connectToDatabase();
  try {
    let charities = await Charity.find({});
    if (charities.length === 0) {
      charities = await Charity.insertMany(DEFAULT_CHARITIES);
    }
    return NextResponse.json(charities);
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
