
import { NextResponse } from "next/server";
import { createSession } from "@/app/lib/auth";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    const validEmail = process.env.DEMO_EMAIL;
    const validPassword = process.env.DEMO_PASSWORD;

    if (!validEmail || !validPassword || !process.env.AUTH_SECRET) {
      return NextResponse.json(
        { message: "Authentication is not configured." },
        { status: 500 }
      );
    }

    if (
      email?.trim().toLowerCase() !== validEmail.toLowerCase() ||
      password !== validPassword
    ) {
      return NextResponse.json(
        { message: "Incorrect email or password. Please try again." },
        { status: 401 }
      );
    }

    const token = createSession();

    const response = NextResponse.json({
      success: true,
      message: "Welcome to Knight Frank.",
    });

    response.cookies.set("kf_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch {
    return NextResponse.json(
      { message: "Unable to process your request." },
      { status: 400 }
    );
  }
}