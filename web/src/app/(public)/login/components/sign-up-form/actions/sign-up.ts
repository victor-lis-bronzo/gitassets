"use server";

import { ResendService, UserService } from "@gitassets/core";
import { SignUpSchema, SignUpType } from "@gitassets/packages";

export type SignUpResponse = {
  success: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
};

export default async function SignUpAction(
  data: SignUpType,
): Promise<SignUpResponse> {
  const result = SignUpSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      error: "Dados inválidos.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const user = await UserService.create(result.data);
    await ResendService.sendWelcomeEmail({
      to: user.email,
      name: user.name || "Usuário - Git Assets",
    });

    return {
      success: true,
      message: "Conta criada com sucesso!",
    };
  } catch (error: any) {
    // if (error.message === "User with same e-mail already exists.") {
    //   return {
    //     success: false,
    //     error: "Este e-mail já está em uso.",
    //   }
    // }

    console.error("SignUpAction Error:", error);
    return {
      success: false,
      error: "Ocorreu um erro ao criar sua conta. Tente novamente mais tarde.",
    };
  }
}
