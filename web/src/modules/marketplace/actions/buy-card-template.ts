"use server";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { CardTemplateService, InsufficientCreditsError } from "@gitassets/core";
import { CardTemplateIdType } from "@gitassets/packages";
import { getServerSession } from "next-auth";

type BuyCardTemplateResponse = {
  success: boolean;
  message: string;
  path?: string;
};

export async function buyCardTemplate({
  cardTemplateId,
}: {
  cardTemplateId: CardTemplateIdType;
}): Promise<BuyCardTemplateResponse> {
  try {
    const session = await getServerSession(nextAuthOptions);

    if (!session) {
      return {
        success: false,
        path: "/login",
        message: "Usuário não autenticado. Faça login para comprar o modelo.",
      };
    }

    const { user } = session;

    const card = await CardTemplateService.acquireWithCredits({
      cardTemplateId,
      userId: user.id,
    });

    return {
      success: true,
      message: "Modelo comprado com sucesso!",
    };
  } catch (error) {
    if (error instanceof InsufficientCreditsError) {
      return {
        success: false,
        message: "Créditos insuficientes para comprar o modelo.",
        path: "/pricing",
      };
    }

    console.error("Error buying card template:", error);

    return {
      success: false,
      message:
        "Falha ao comprar modelo. Tente novamente, se o problema persistir, contate o suporte.",
    };
  }
}
