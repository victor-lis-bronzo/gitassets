import { env } from "@config/env";
import { NotFoundError } from "@errors/not-found";
import { mpPayment, mpPreference } from "@lib/mercado-pago/mercado-pago";
import { GetPaymentType } from "@gitassets/packages";
import { GetPreferenceType } from "@gitassets/packages";
import { UserWithoutPasswordType } from "@gitassets/packages";
import { CreditPackageType } from "@gitassets/packages";
import { PaymentCreateData } from "mercadopago/dist/clients/payment/create/types";

export class MercadoPagoService {
  // static async createPayment({
  //   paymentData,
  //   external_reference,
  // }: {
  //   paymentData: CreatePreferenceType;
  //   external_reference?: string;
  // }): Promise<{ preference_id: string; payment_url: string }> {
  //   const baseUrl = process.env.API_BASE_URL || "http://localhost:3435"; // Defina isso no seu env
  //   const preference = await mpPreference.create({
  //     body: {
  //       items: [
  //         {
  //           id: paymentData.id,
  //           title: paymentData.description,
  //           unit_price: paymentData.unit_price,
  //           quantity: paymentData.quantity,
  //         },
  //       ],
  //       external_reference,
  //       // payment_methods: {
  //       //   default_payment_method_id: "pix",
  //       // },
  //       back_urls: {
  //         success: `${baseUrl}/payment/success`,
  //         failure: `${baseUrl}/payment/failure`,
  //         pending: `${baseUrl}/payment/pending`,
  //       },
  //     },
  //   });

  //   const payment_url = preference.init_point || preference.sandbox_init_point;

  //   if (!preference.id || !payment_url) throw new NotFoundError();

  //   return { preference_id: preference.id, payment_url };
  // }

  static async createOrder({
    creditPackage,
    user,
  }: {
    creditPackage: CreditPackageType;
    user: UserWithoutPasswordType;
  }): Promise<{ payment_url: string; payment_id: string } | null> {
    const { transaction_amount, description, payer_email } = {
      transaction_amount: creditPackage.price,
      description: creditPackage.name,
      payer_email: user.email,
    };

    const body = {
      transaction_amount: Number(transaction_amount),
      description,
      payment_method_id: "pix",
      payer: {
        email: payer_email,
      },
      notification_url: `${env.MERCADO_PAGO_WEBHOOK_URL}`,
    } satisfies PaymentCreateData["body"];

    const order = await mpPayment.create({ body });

    if (!order) {
      return null;
    }

    return {
      payment_url: order!.point_of_interaction!.transaction_data!
        .ticket_url as string,
      payment_id: `${order!.id}`,
    };
  }

  static async getPreference({
    preference_id,
  }: Pick<GetPreferenceType, "preference_id">): Promise<{
    payment: any;
  }> {
    try {
      const payment = await mpPreference.get({ preferenceId: preference_id });
      return {
        payment,
      };
    } catch {
      throw new NotFoundError();
    }
  }

  static async getPayment({
    payment_id,
  }: Pick<GetPaymentType, "payment_id">): Promise<any> {
    try {
      const payment = await mpPayment.get({ id: payment_id });
      console.log(
        `[Webhook] [Payment ID: ${payment.id}] [Status: ${payment.status}]`,
      );
      return payment;
    } catch {
      throw new NotFoundError();
    }
  }

  static validateSignature({
    signatureHeader,
  }: {
    signatureHeader: string;
  }): boolean {
    return signatureHeader === env.MERCADO_PAGO_WEBHOOK_SECRET;
  }
}
