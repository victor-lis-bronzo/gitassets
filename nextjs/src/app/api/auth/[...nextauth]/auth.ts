import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const useSecureCookies = process.env.NEXTAUTH_URL?.startsWith("https://");
const cookiePrefix = useSecureCookies ? "__Secure-" : "";
const hostName = new URL(process.env.NEXTAUTH_URL || "http://localhost:3000")
  .hostname;

export const nextAuthOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  // theme: {
  //   colorScheme: "auto",
  //   brandColor: "#000000",
  //   logo: "/logo.png",
  // },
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
          // console.log("--------------- Authorize called ---------------");

          const signInUrl = `${process.env.API_URL}/auth/sign-in`;

          const response = await fetch(signInUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(credentials),
          });

          const backendResponse = await response.json();
          // console.log("Sign-in response:", backendResponse);

          if (!response.ok) {
            console.error("[NextAuth] authorize error", response.statusText);
            return null;
          }

          // console.log("Backend response:", backendResponse);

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
            // console.log("Authorized user:", responsePayload);
            // console.log("--------------- Authorize called ---------------");
            return responsePayload;
          }

          // console.log("--------------- Authorize called ---------------");
          return null;
        } catch (error) {
          console.error("[NextAuth] authorize error", error);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60 * 7, // 7 days
  },
  callbacks: {
    async jwt({ token, user, trigger, session }: any) {
      // console.log("--------------- JWT callback called ---------------");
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
      // console.log("Current token:", token);
      // console.log("JWT callback trigger:", trigger);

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
          // console.log("Token after refresh:", token);
        } catch (error) {
          console.error("[NextAuth] Error refreshing user data:", error);
        }
      }

      // console.log("Final token returned:", token);

      // console.log("--------------- JWT callback called ---------------");
      return token;
    },
    async session({ session, token }: any) {
      // console.log("--------------- Session callback called ---------------");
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
      // console.log("Session callback result:", session);
      // console.log("--------------- Session callback called ---------------");
      return session;
    },
  },
};

// console.log("NEXTAUTH_SECRET:", process.env.NEXTAUTH_SECRET);