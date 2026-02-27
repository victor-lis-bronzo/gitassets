import { type NextRequest, NextResponse } from "next/server";
import { TokenType } from "@/app/api/auth/_settings/callbacks/_types/token";
import { getToken } from "next-auth/jwt";
import { UserService } from "@gitassets/core";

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
  "/sign-out",
];
export const adminRoutes = ["/admin", "/admin/:path*"];

type User = Awaited<ReturnType<typeof UserService.findById>>;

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
    return NextResponse.redirect(url);
  }

  let dbUser: User | null = null;

  try {
    dbUser = await UserService.findById(token?.id || "");
  } catch {
    const url = new URL("/sign-out", req.nextUrl.origin);
    url.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  if (token?.updatedAt && dbUser?.updatedAt) {
    const tokenTime = new Date(token.updatedAt).getTime();
    const dbUserTime = new Date(dbUser.updatedAt).getTime();
    if (tokenTime < dbUserTime) {
      const url = new URL("/sign-out", req.nextUrl.origin);
      url.searchParams.set("callbackUrl", req.nextUrl.pathname);
      return NextResponse.redirect(url);
    }
  }

  const isAdminRoute = pathname.includes("/admin");

  if (isAdminRoute && token?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/", req.nextUrl.origin));
  }

  return NextResponse.next();
}
