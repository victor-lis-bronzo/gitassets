import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { redirect } from "next/navigation";
import { AuthCodeService, ResendService } from "@gitassets/core";

export async function SendMailAction() {
  const session = await getServerSession(nextAuthOptions);

  if (!session || !session.user || !session.user.email) {
    return redirect("/login");
  }

  const { user } = session;

  if (user.isVerified) {
    return redirect("/");
  }

  const { code: existentCode } = await AuthCodeService.findValidCode({
    type: "ACCOUNT_VALIDATION",
    email: user.email,
  });

  if (existentCode) return;

  const { code } = await AuthCodeService.create({
    type: "ACCOUNT_VALIDATION",
    userId: user.id,
  });

  await ResendService.sendVerificationEmail({
    to: user.email,
    name: user.name || "Usuário - Git Assets",
    code,
  });
}
