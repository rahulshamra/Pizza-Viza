import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { hashPassword } from "@/lib/auth/password";
import { signAuthToken } from "@/lib/auth/jwt";
import User from "@/models/User";

export async function POST(req) {
  try {
    const { Username, Password, Email} = await req.json();

    if (!Username || !Password || !Email ) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    await connectDB();

    const existingUser = await User.findOne({ username: Username });
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "Username already exists." },
        { status: 409 }
      );
    }

    const hashedPassword = await hashPassword(Password);
    const user = await User.create({
      username: Username,
      password: hashedPassword,
      email: Email,
    });

    const authToken = signAuthToken(user._id);

    return NextResponse.json({ success: true, authToken });
  } catch (error) {
    console.error("[signup] error:", error);
    if (error.name === "MongooseServerSelectionError") {
      return NextResponse.json(
        {
          success: false,
          message:
            "Sign-up is temporarily unavailable because the database cannot be reached. Check MongoDB Atlas Network Access for this server.",
        },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
