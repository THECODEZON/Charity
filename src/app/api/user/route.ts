import { NextResponse, NextRequest } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import { User } from "@/models/User";
import { Score } from "@/models/Score";
import { Charity } from "@/models/Charity";
import * as jose from "jose";

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key_change_in_production';

export async function GET(req: NextRequest) {
  await connectToDatabase();
  const token = req.cookies.get("auth-token")?.value;

  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const secret = new TextEncoder().encode(JWT_SECRET);
    const { payload } = await jose.jwtVerify(token, secret);
    
    if (!payload.id) return NextResponse.json({ error: "Invalid token payload" }, { status: 401 });

    const user = await User.findById(payload.id).populate({ path: "selectedCharityId", model: Charity });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const scores = await Score.find({ userId: user._id })
      .sort({ date: -1 })
      .limit(5);

    return NextResponse.json({ user, scores });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 401 });
  }
}

