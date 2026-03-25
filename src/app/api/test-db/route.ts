import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongoose";
export async function GET() {
  try {
    const conn = await connectToDatabase();
    return NextResponse.json(
      { 
        message: "Successfully connected to MongoDB!",
        readyState: conn.connection.readyState,
        host: conn.connection.host,
        name: conn.connection.name
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { 
        message: "Failed to connect to MongoDB", 
        error: error instanceof Error ? error.message : String(error) 
      },
      { status: 500 }
    );
  }
}
