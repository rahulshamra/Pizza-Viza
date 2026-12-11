import { NextResponse } from "next/server";
import { LoginAdminToken } from "@/lib/auth/jwt";

export async function POST(req) {
  const { username, password } = await req.json();

  // Hardcoded check against env vars
  if (
    username !== process.env.ADMIN_USERNAME ||
    password !== process.env.ADMIN_PASSWORD
  ) {
    return NextResponse.json({ success: false, message: "Invalid credentials." }, { status: 401 });
  }

  // Sign a special admin token
  const token =LoginAdminToken(password);
  return NextResponse.json({ success: true, token });
}