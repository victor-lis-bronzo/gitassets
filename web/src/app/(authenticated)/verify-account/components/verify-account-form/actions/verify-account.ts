"use server";

import { UserService, AuthCodeService } from "@gitassets/core";
import { VerifyAccountSchema, verifyAccountType } from "../_types/form";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { getServerSession } from "next-auth";

export type VerifyAccountResponse = {
  success: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
};

export default async function verifyAccountAction(
  data: verifyAccountType,
): Promise<VerifyAccountResponse> {
  try {
    const result = VerifyAccountSchema.safeParse(data);

    if (!result.success) {
      return {
        success: false,
        error: "Dados inválidos.",
        errors: result.error.flatten().fieldErrors,
      };
    }

    const session = await getServerSession(nextAuthOptions);

    if (!session || !session.user || !session.user.email) {
      return {
        success: false,
        error: "Usuário não autenticado.",
      };
    }

    if (session.user.isVerified) {
      return {
        success: false,
        error: "Usuário já verificado.",
      };
    }

    const { isValid, user } = await AuthCodeService.validateExistingCode({
      code: data.code,
      email: session.user.email,
      type: "ACCOUNT_VALIDATION",
    });

    if (!isValid) {
      return {
        success: false,
        error:
          "Código de verificação inválido. Talvez o código tenha expirado.",
      };
    }

    const response = await UserService.verifyUser({
      id: user!.id,
      email: user!.email,
    });

    await UserService.addCredits(user!.id, 60);

    if (!response) {
      return {
        success: false,
        error:
          "Não foi possível verificar a conta. Tente novamente mais tarde.",
      };
    }

    return {
      success: true,
      message: "Conta verificada com sucesso!",
    };
  } catch (error: any) {
    // if (error.message === "User with same e-mail already exists.") {
    //   return {
    //     success: false,
    //     error: "Este e-mail já está em uso.",
    //   }
    // }

    console.error("VerifyAccountAction Error:", error);
    return {
      success: false,
      error:
        "Ocorreu um erro ao verificar sua conta. Tente novamente mais tarde.",
    };
  }
}
