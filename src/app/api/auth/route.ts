import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import { User } from "@/models/User";
import { Charity } from "@/models/Charity";
import bcrypt from "bcryptjs";
import * as jose from "jose";

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key_change_in_production';

export async function POST(req: Request) {
  console.log("POST /api/auth started");
  await connectToDatabase();
  console.log("DB connected successfully");
  try {
    const { email, password, name } = await req.json();
    console.log("Parsed JSON:", { email, name });
    if (!email || !password) return NextResponse.json({ error: "Email and password are required" }, { status: 400 });

    let user = await User.findOne({ email }).select("+password").populate("selectedCharityId");
    console.log("User found:", !!user);
    
    // Login flow
    if (user) {
      if (!user.password) {
        return NextResponse.json({ error: "Please log in with your original method or reset password" }, { status: 400 });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }
      console.log("Password verified");
    } 

    // Signup flow
    else {
      if (!name) return NextResponse.json({ error: "Name is required for signup" }, { status: 400 });
      const hashedPassword = await bcrypt.hash(password, 10);
      user = await User.create({ email, name, password: hashedPassword });
    }
    
    // Generate JWT
    const secret = new TextEncoder().encode(JWT_SECRET);
    const token = await new jose.SignJWT({ 
      id: user._id.toString(), 
      email: user.email, 
      role: user.role 
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setExpirationTime('7d')
      .sign(secret);

    const response = NextResponse.json({
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      isSubscribed: user.isSubscribed,
      winnings: user.winnings,
      selectedCharityId: user.selectedCharityId
    });

    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7 // 7 days
    });

    return response;
  } catch (err) {
    console.error("Auth error:", err);
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}


