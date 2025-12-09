import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/errors/not-found";
import {
  PaymentIdType,
  PaymentSchema,
  PaymentType,
  CreatePaymentType,
  UpdatePaymentType,
} from "@/schemas/payment";

import { UserIdType } from "@/schemas/user";
import { UserService } from "./user";
import { CreditPackageService } from "./credit-package";
import { PaymentStatus } from "@prisma/generated/prisma/client";

export class PaymentService {
  static async create(
    userId: UserIdType,
    data: CreatePaymentType
  ): Promise<PaymentType> {
    const payment = await prisma.payment.create({
      data: {
        ...data,
        userId,
      },
    });

    return PaymentSchema.parse(payment);
  }

  static async findById(
    id: PaymentIdType,
    userId: UserIdType
  ): Promise<PaymentType> {
    const payment = await prisma.payment.findUnique({
      where: { id, userId },
    });

    if (!payment) {
      throw new NotFoundError("Payment not found");
    }

    return PaymentSchema.parse(payment);
  }

  static async findManyByUserId(userId: UserIdType): Promise<PaymentType[]> {
    const payments = await prisma.payment.findMany({
      where: { userId },
    });
    return z.array(PaymentSchema).parse(payments);
  }

  static async update(
    id: PaymentIdType,
    userId: UserIdType,
    data: Partial<UpdatePaymentType>
  ): Promise<PaymentType> {
    await PaymentService.findById(id, userId);

    const payment = await prisma.payment.update({
      where: { id, userId },
      data,
    });

    return PaymentSchema.parse(payment);
  }

  static async updateStatus(
    paymentGatewayId: string,
    data: UpdatePaymentType
  ): Promise<PaymentType> {
    const existingPayment = await PaymentService.findByPaymentGatewayId(
      paymentGatewayId
    );

    const payment = await prisma.payment.update({
      where: { id: existingPayment.id },
      data,
    });

    if (payment.status === PaymentStatus.APPROVED) {
      const creditPackage = await CreditPackageService.findById(
        payment.creditPackageId
      );
      await UserService.addCredits(payment.userId, creditPackage.credits);
    }

    return PaymentSchema.parse(payment);
  }

  static async findByPaymentGatewayId(
    paymentGatewayId: string
  ): Promise<PaymentType> {
    const payment = await prisma.payment.findUnique({
      where: { paymentGatewayId },
    });

    if (!payment) {
      throw new NotFoundError("Payment not found");
    }

    return PaymentSchema.parse(payment);
  }
}
