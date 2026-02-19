import { CookiesOptions } from "next-auth";

const useSecureCookies =
  process.env.NEXTAUTH_URL?.startsWith("https://") ?? false;

const hostName = new URL(process.env.NEXTAUTH_URL || "http://localhost:3000")
  .hostname;

const cookiePrefix = useSecureCookies ? "__Secure-" : "";

export const sessionCookieName = `${cookiePrefix}next-auth.session-token`;

export const authCookies: Partial<CookiesOptions> = {
  sessionToken: {
    name: sessionCookieName,
    options: {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: useSecureCookies,
      domain: hostName === "localhost" ? "localhost" : "." + hostName,
    },
  },
};

export const useSecureCookiesConfig = useSecureCookies;
