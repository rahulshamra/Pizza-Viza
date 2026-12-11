import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { comparePassword } from "@/lib/auth/password";
import { signAuthToken } from "@/lib/auth/jwt";
import User from "@/models/User";

export async function POST(req) {
  try {
    const { Username, Password } = await req.json();

    if (!Username || !Password) {
      return NextResponse.json(
        { success: false, message: "Username and password are required." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ username: Username });
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User does not exist." },
        { status: 404 }
      );
    }

    const passwordMatches = await comparePassword(Password, user.password);
    if (!passwordMatches) {
      return NextResponse.json(
        { success: false, message: "Incorrect password." },
        { status: 401 }
      );
    }

    const authToken = signAuthToken(user._id);
    return NextResponse.json({ success: true, authToken });
  } catch (error) {
    console.error("[login] error:", error);
    if (error.name === "MongooseServerSelectionError") {
      return NextResponse.json(
        {
          success: false,
          message:
            "Login is temporarily unavailable because the database cannot be reached. Check MongoDB Atlas Network Access for this server.",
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
