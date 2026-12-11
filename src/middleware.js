import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("adminToken")?.value;
  const isLoginPage = req.nextUrl.pathname === "/admin/login";

  // No token + trying to access admin → redirect to login
  if (!token && !isLoginPage) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  // Has token + trying to visit login page → redirect to dashboard
  if (token && isLoginPage) {
    return NextResponse.redirect(new URL("/admin", req.url));
  }

  // Everything else → let through
}

export const config = {
  matcher: ["/admin/:path*"],
};