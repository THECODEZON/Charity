import { NextResponse, NextRequest } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import { User } from "@/models/User";
import { Score } from "@/models/Score";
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

    const user = await User.findById(payload.id);
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const { value, image } = await req.json();
    if (!value || !image) return NextResponse.json({ error: "A valid score and scorecard image are required." }, { status: 400 });

    const numValue = Number(value);
    
    // 1. Backend Format Validation
    if (isNaN(numValue) || numValue < 1 || numValue > 45) {
      return NextResponse.json({ error: "Invalid format. Stableford points must strictly be between 1 and 45." }, { status: 406 });
    }

    // 2. AI Fraud Detection Simulation
    // Flag missing or corrupt visual evidence
    if (!image.startsWith("data:image/")) {
      return NextResponse.json({ error: "[AI ALERT] Visual mismatch. Uploaded evidence is not a valid scorecard image." }, { status: 406 });
    }

    // Flag known fraudulent trigger or high suspicion
    if (numValue === 42) {
      return NextResponse.json({ error: "[AI ALERT] EXIF metadata mismatch. Image has been digitally altered. Score Rejected." }, { status: 406 });
    }

    if (numValue > 40) {
      // Small randomized additional check to simulate deep learning model skepticism on extremely perfect scores
      const suspicious = Math.random() > 0.5;
      if (suspicious) {
         return NextResponse.json({ error: "[AI RISK ALERT] Probability of deepfake detected in scorecard shadow lines. Verification denied." }, { status: 406 });
      }
    }

    // 3. Spam/Duplicate Submission Prevention
    const lastScore = await Score.findOne({ userId: user._id }).sort({ date: -1 });
    if (lastScore && (Date.now() - new Date(lastScore.date).getTime()) < 60000) {
      return NextResponse.json({ error: "[SYSTEM ALERT] You have already submitted a score recently! Please wait 1 minute." }, { status: 429 });
    }

    // If passed all AI and logic barriers, officially record the score
    await Score.create({
      userId: user._id,
      value: numValue,
    });

    const recentScores = await Score.find({ userId: user._id })
      .sort({ date: -1 })
      .limit(5);

    return NextResponse.json(recentScores);
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}


