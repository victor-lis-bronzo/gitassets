import { redirect } from "next/navigation"; 
import { signOutEvent } from "@/app/api/auth/_settings/config/events";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { getServerSession } from "next-auth";
import { JWT } from "next-auth/jwt";

export default async function SignOutPage() {
  const session = await getServerSession(nextAuthOptions);

  if (!session || !session?.accessToken) {
    return redirect("/login");
  }

  await signOutEvent({
    session: session,
    token: session!.accessToken as unknown as JWT,
  });
  return redirect("/");
}
