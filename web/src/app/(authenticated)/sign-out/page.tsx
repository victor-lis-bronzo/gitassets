"use client";
import { signOut } from "next-auth/react";
import { notFound } from "next/navigation";

export default function SignOutPage() {
  signOut({
    redirect: true,
    callbackUrl: "/login",
  });
  return notFound();
}
