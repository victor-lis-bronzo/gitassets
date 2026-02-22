"use server";

import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { UserCardService } from "@gitassets/core";
import { UserCardSchema, UserCardType } from "@gitassets/packages";
import { getServerSession } from "next-auth";

export type SaveCardResponse = {
  success: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
};

export default async function SaveCardAction({
  id,
  data,
}: {
  id: UserCardType["id"];
  data: UserCardType;
}): Promise<SaveCardResponse> {
  const session = await getServerSession(nextAuthOptions);

  if (!session || !session.user || !session.user.id) {
    return {
      success: false,
      error: "Usuário não autenticado.",
    };
  }

  const result = UserCardSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      error: "Dados inválidos.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    console.log({
      id,
      userId: session.user.id,
      data: result.data,
    });
    await UserCardService.update({
      id,
      userId: session.user.id,
      data: {
        data: result.data.data,
      },
    });
    return {
      success: true,
      message: "Cartão salvo com sucesso!",
    };
  } catch (error: any) {
    console.error("SaveCardAction Error:", error);
    return {
      success: false,
      error: "Ocorreu um erro ao salvar o cartão. Tente novamente mais tarde.",
    };
  }
}
