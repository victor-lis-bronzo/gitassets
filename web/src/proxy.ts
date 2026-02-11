import { type NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

interface Token {
  name: string;
  email: string;
  sub: string;
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    credits: number;
    role: "USER" | "ADMIN";
  };
  iat: number;
  exp: number;
  jti: string;
}

export const config = {
  matcher:
    "/((?!.*\\.|_next/static|_next/image|favicon.ico|api|guest|locker).*)",
};

export const publicRoutes = ["/", "/login", "/marketplace", "/pricing"];
export const adminRoutes = ["/admin", "/admin/:path*"];

export default async function proxy(req: NextRequest) {
  // const pathname = req.nextUrl.pathname;

  // if (publicRoutes.includes(pathname)) {
  //   return NextResponse.next();
  // }

  // const token = (await getToken({
  //   req,
  //   secret: process.env.NEXTAUTH_SECRET,
  // })) as Token | null;
  // console.log("Middleware token:", token);

  // if (!token) {
    // const url = new URL("/login", req.nextUrl.origin);
  //   url.searchParams.set("callbackUrl", req.nextUrl.pathname);
    // return NextResponse.redirect(url);
  // }

  // const isAdminRoute = pathname.startsWith("/admin");

  // if (isAdminRoute && token.user?.role !== "ADMIN") {
  //   return NextResponse.redirect(new URL("/", req.nextUrl.origin));
  // }

  return NextResponse.next();
}
