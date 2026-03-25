import { NextResponse, NextRequest } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import { User } from "@/models/User";
import * as jose from "jose";

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key_change_in_production';

export async function POST(req: NextRequest) {
  await connectToDatabase();
  try {
    const token = req.cookies.get("auth-token")?.value;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const secret = new TextEncoder().encode(JWT_SECRET);
    const { payload } = await jose.jwtVerify(token, secret);
    if (!payload.id) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

    const { isSubscribed } = await req.json();
    if (typeof isSubscribed !== "boolean") return NextResponse.json({ error: "Invalid data" }, { status: 400 });

    const user = await User.findByIdAndUpdate(
      payload.id,
      { isSubscribed },
      { new: true }
    );
    
    return NextResponse.json(user);
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}

