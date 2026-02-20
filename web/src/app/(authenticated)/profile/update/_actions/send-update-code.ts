import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { AuthCodeService, ResendService } from "@gitassets/core";
import { redirect } from "next/navigation";

type SendUpdateCodeActionResponse = {
  success: boolean;
  error?: string;
}

export async function SendUpdateCodeAction(): Promise<SendUpdateCodeActionResponse> {
  "use server";
  try {
    const session = await getServerSession(nextAuthOptions);

    if (!session || !session.user || !session.user.email) {
      redirect("/login");
    }

    const { code } = await AuthCodeService.create({
      type: "PROFILE_UPDATE",
      userId: session.user.id,
    });

    console.log("Generated profile update code:", code);

    const result = await ResendService.sendProfileUpdateEmail({
      to: session.user.email,
      name: session.user.name || "Usuário - Git Assets",
      code,
    });

    console.log("Profile update code sent successfully:", result);

    return {
      success: true,
    }
  } catch (error) {
    console.error("Error sending profile update code:", error);

    return {
      success: false,
      error: "Ocorreu um erro ao enviar o código de atualização. Por favor, tente novamente.",
    }
  }
}
