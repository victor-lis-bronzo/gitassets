import { type NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
// import { jwtDecode } from "jwt-decode";

// interface Payload {
//   user: {
//     id: number;
//     name: string;
//     username: string;
//     type: string;
//     lobbyId: number | null;
//   };
// }

interface Token {
  user: {
    token: string;
  };
}

export const config = {
  matcher:
    "/((?!.*\\.|_next/static|_next/image|favicon.ico|api|guest|locker).*)",
};

export const publicRoutes = ["/", "/login", "/home"];

export default async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const searchParams = req.nextUrl.searchParams;

  // console.log("Middleware pathname:", pathname);
  // console.log("Middleware searchParams:", searchParams.toString());

  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  const token = (await getToken({ req })) as Token | null;
  console.log("Middleware token:", token);

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.nextUrl.origin));
  }

  return NextResponse.next();
}
