import type { NextAuthOptions } from "next-auth";
import { authCookies } from "@/modules/auth/config/cookies";
import { credentialsProvider } from "@/modules/auth/providers/credentials";
import { jwtCallback } from "@/modules/auth/callbacks/jwt";
import { sessionCallback } from "@/modules/auth/callbacks/session";
import { signOutEvent } from "@/modules/auth/config/events";

export const nextAuthOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  debug: true,
  pages: {
    signIn: "/login",
    signOut: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60 * 7,
  },
  cookies: authCookies,
  providers: [credentialsProvider],
  callbacks: {
    jwt: jwtCallback,
    session: sessionCallback,
  },
  events: {
    signOut: signOutEvent,
  },
};