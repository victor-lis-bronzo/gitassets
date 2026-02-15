"use client";
import { signOut } from "next-auth/react";

export default function SignOutPage() {
  return signOut({
    redirect: true,
    callbackUrl: "/",
  });
}
