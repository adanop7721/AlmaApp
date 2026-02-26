import { NextRequest, NextResponse } from "next/server";
import { MOCK_CREDENTIALS, AUTH_COOKIE } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  if (
    username === MOCK_CREDENTIALS.username &&
    password === MOCK_CREDENTIALS.password
  ) {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(AUTH_COOKIE, "true", {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 8, // 8 hours
    });
    return res;
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}
