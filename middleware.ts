import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = () => new TextEncoder().encode(process.env.ADMIN_SESSION_SECRET || "");

export async function middleware(request: NextRequest) {
  // The login page must remain reachable without an existing session.
  if (request.nextUrl.pathname === "/admin/login") return NextResponse.next();

  const token = request.cookies.get("circle_admin")?.value;
  if (!token) return NextResponse.redirect(new URL("/admin/login", request.url));
  try {
    await jwtVerify(token, secret(), { issuer: "circle" });
    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(new URL("/admin/login", request.url));
    response.cookies.delete("circle_admin");
    return response;
  }
}

export const config = { matcher: ["/admin/:path*"] };
