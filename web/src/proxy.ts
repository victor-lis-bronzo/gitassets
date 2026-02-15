import { type NextRequest, NextResponse } from "next/server";
import { TokenType } from "@/app/api/auth/_settings/callbacks/_types/token";
import { getToken } from "next-auth/jwt";

export const config = {
  matcher:
    "/((?!.*\\.|_next/static|_next/image|favicon.ico|api|guest|locker).*)",
};

export const publicRoutes = [
  "/",
  "/login",
  "/marketplace",
  "/pricing",
  "/docs",
  "/terms",
];
export const adminRoutes = ["/admin", "/admin/:path*"];

export default async function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  const token = (await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  })) as TokenType | null;

  if (token && pathname.startsWith("/login")) {
    const url = new URL("/", req.nextUrl.origin);
    return NextResponse.redirect(url);
  }

  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  if (!token) {
    const url = new URL("/login", req.nextUrl.origin);
    url.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  if (token.exp && Date.now() >= token.exp * 1000) {
    const url = new URL("/sign-out", req.nextUrl.origin);
    url.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(url)
  }

  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute && token.user?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/", req.nextUrl.origin));
  }

  return NextResponse.next();
}
