"use server";

import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import {
  CreditPackageService,
  MercadoPagoService,
  PaymentService,
} from "@gitassets/core";
import { CreditPackageIdType } from "@gitassets/packages";

export type BuyCreditPackageResponse = {
  success: boolean;
  payment_url?: string;
  error?: string;
};

export async function BuyCreditPackageAction(
  packageId: CreditPackageIdType,
): Promise<BuyCreditPackageResponse> {
  const session = await getServerSession(nextAuthOptions);

  if (!session?.user?.id) {
    return {
      success: false,
      error: "Você precisa estar logado para comprar créditos.",
    };
  }

  const userId = session.user.id;

  try {
    const creditPackage = await CreditPackageService.findById({ id: packageId });

    const payment = await PaymentService.create(userId, {
      creditPackageId: creditPackage.id,
      amount: creditPackage.price,
    });

    const order = await MercadoPagoService.createOrder({
      creditPackage,
      user: session.user as any,
    });

    if (!order?.payment_id || !order?.payment_url) {
      return {
        success: false,
        error: "Não foi possível criar o pedido de pagamento.",
      };
    }

    await PaymentService.update(payment.id, userId, {
      paymentGatewayId: order.payment_id,
    });

    return {
      success: true,
      payment_url: order.payment_url,
    };
  } catch (error: any) {
    console.error("BuyCreditPackageAction Error:", error);

    if (error.message === "Credit package not found") {
      return {
        success: false,
        error: "Pacote de créditos não encontrado.",
      };
    }

    return {
      success: false,
      error:
        "Ocorreu um erro ao processar sua compra. Tente novamente mais tarde.",
    };
  }
}