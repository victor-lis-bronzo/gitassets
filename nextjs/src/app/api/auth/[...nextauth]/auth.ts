import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { cookies } from "next/headers";

const useSecureCookies =
  process.env.NEXTAUTH_URL?.startsWith("https://") ?? false;
const hostName = new URL(process.env.NEXTAUTH_URL || "http://localhost:3000")
  .hostname;
const cookiePrefix = useSecureCookies ? "__Secure-" : "";
const sessionCookieName = `${cookiePrefix}next-auth.session-token`;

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
    maxAge: 24 * 60 * 60 * 7, // 7 days
  },
  cookies: {
    sessionToken: {
      name: `${cookiePrefix}next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: useSecureCookies,
        domain: hostName == "localhost" ? "localhost" : "." + hostName,
      },
    },
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "email", type: "text" },
        password: { label: "password", type: "password" },
      },
      async authorize(credentials, req) {
        try {
          const signInUrl = `${process.env.API_URL}/auth/sign-in`;

          const response = await fetch(signInUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(credentials),
          });

          if (!response.ok) {
            console.error("[NextAuth] authorize error", response.statusText);
            return null;
          }

          const backendResponse = await response.json();
          if (
            backendResponse &&
            backendResponse.token &&
            backendResponse.user
          ) {
            const responsePayload = {
              id: backendResponse.user.id,
              name: backendResponse.user.name,
              email: backendResponse.user.email,
              credits: backendResponse.user.credits,
              role: backendResponse.user.role,
              token: backendResponse.token,
            };
            return responsePayload;
          }

          return null;
        } catch (error) {
          console.error("[NextAuth] authorize error", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }: any) {
      if (user) {
        token.accessToken = user.token;
        token.user = {
          id: user.id,
          name: user.name,
          email: user.email,
          credits: user.credits,
          role: user.role,
        };
      }

      if (trigger === "update") {
        try {
          const response = await fetch(`${process.env.API_URL}/users/profile`, {
            headers: {
              Authorization: `Bearer ${token.accessToken}`,
            },
          });

          if (response.ok) {
            const data = await response.json();
            if (data?.user) {
              token.user = {
                ...token.user,
                credits: data.user.credits,
                role: data.user.role,
                name: data.user.name,
                email: data.user.email,
              };
            }
          }
        } catch (error) {
          console.error("[NextAuth] Error refreshing user data:", error);
        }
      }

      return token;
    },
    async session({ session, token }: any) {
      if (token.user) {
        session.user.id = token.user.id;
        session.user.name = token.user.name;
        session.user.email = token.user.email;
        session.user.credits = token.user.credits;
        session.user.role = token.user.role;
      }
      if (token.accessToken) {
        session.accessToken = token.accessToken;
      }
      session.exp = token.exp;

      return session;
    },
  },
  events: {
    async signOut({ token }) {
      const authCookies = await cookies();
      authCookies.delete(sessionCookieName);

      const csrfCookieName = `${
        useSecureCookies ? "__Host-" : ""
      }next-auth.csrf-token`;
      authCookies.delete(csrfCookieName);

      if (token?.accessToken) {
        try {
          console.log("Token backend invalidado (Simulação)");
        } catch (e) {
          console.error("Erro ao invalidar token no backend", e);
        }
      }

      console.log(
        "Logout processado no servidor. Cookies marcados para deleção."
      );
    },
  },
};
