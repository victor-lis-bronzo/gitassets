import type { NextAuthOptions } from "next-auth";
import { authCookies } from "../_settings/config/cookies";
import { credentialsProvider } from "../_settings/providers/credentials";
import { jwtCallback } from "../_settings/callbacks/jwt";
import { sessionCallback } from "../_settings/callbacks/session";
import { signOutEvent } from "../_settings/config/events";

export const nextAuthOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  debug: true,
  pages: {
    signIn: "/login",
    signOut: "/sign-out",
    error: "/not-found",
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