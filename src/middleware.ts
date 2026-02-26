import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE } from "@/lib/auth";

export function middleware(req: NextRequest) {
  const isAuthed = req.cookies.get(AUTH_COOKIE)?.value === "true";

  if (req.nextUrl.pathname.startsWith("/internal") && !isAuthed) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (req.nextUrl.pathname === "/login" && isAuthed) {
    return NextResponse.redirect(new URL("/internal", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/internal/:path*", "/login"],
};
