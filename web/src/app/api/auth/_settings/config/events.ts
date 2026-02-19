import { EventCallbacks } from "next-auth";
import { sessionCookieName, useSecureCookiesConfig } from "./cookies";

export const signOutEvent: EventCallbacks["signOut"] = async () => {
  const { cookies } = await import("next/headers");
  const authCookies = await cookies();

  authCookies.delete(sessionCookieName);

  const csrfCookieName = `${
    useSecureCookiesConfig ? "__Host-" : ""
  }next-auth.csrf-token`;
  authCookies.delete(csrfCookieName);

  console.log("Cookies de sessão removidos forçadamente no servidor.");
};