import prisma, { PaymentStatus, Prisma } from "@gitcards/database";
import { NotFoundError } from "@errors/not-found";

import {
  PaymentIdType,
  PaymentSchema,
  PaymentType,
  CreatePaymentType,
  UpdatePaymentType,
  PaymentStatusType,
  AdminPaymentSchema,
  AdminPaymentType,
} from "@gitcards/packages";

import { UserIdType } from "@gitcards/packages";
import { UserService } from "./user";
import { CreditPackageService } from "./credit-package";

function mapMercadoPagoStatus(status: string): PaymentStatusType {
  switch (status) {
    case "approved":
      return PaymentStatus.APPROVED;
    case "pending":
    case "in_process":
      return PaymentStatus.PENDING;
    case "rejected":
      return PaymentStatus.REJECTED;
    case "cancelled":
      return PaymentStatus.CANCELLED;
    default:
      return PaymentStatus.PENDING;
  }
}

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

  static async findById_INTERNAL_USE_ONLY(
    id: PaymentIdType
  ): Promise<PaymentType> {
    const payment = await prisma.payment.findUnique({
      where: { id },
    });

    if (!payment) {
      throw new NotFoundError("Payment not found");
    }

    return PaymentSchema.parse(payment);
  }

  static async findMany(): Promise<PaymentType[]> {
    const payments = await prisma.payment.findMany();
    return payments.map((payment: any) => PaymentSchema.parse(payment));
  }

  static async findMany_ADMIN(): Promise<AdminPaymentType[]> {
    const payments = await prisma.payment.findMany({
      include: {
        user: { select: { id: true, email: true, name: true } },
        creditPackage: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return payments.map((payment: any) => AdminPaymentSchema.parse(payment));
  }

  static async findById_ADMIN(id: PaymentIdType): Promise<AdminPaymentType> {
    const payment = await prisma.payment.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, email: true, name: true } },
        creditPackage: { select: { id: true, name: true } },
      },
    });

    if (!payment) {
      throw new NotFoundError("Payment not found");
    }

    return AdminPaymentSchema.parse(payment);
  }

  static async update_ADMIN(
    id: PaymentIdType,
    data: Partial<UpdatePaymentType>
  ): Promise<PaymentType> {
    const payment = await prisma.payment.update({
      where: { id },
      data: { ...data } as Prisma.PaymentUncheckedUpdateInput,
    });

    // If status changed to APPROVED, add credits
    if (data.status === PaymentStatus.APPROVED) {
      const creditPackage = await CreditPackageService.findById({
        id: payment.creditPackageId
      });
      await UserService.addCredits(payment.userId, creditPackage.credits);
    }

    return PaymentSchema.parse(payment);
  }

  static async findManyByUserId(userId: UserIdType): Promise<PaymentType[]> {
    const payments = await prisma.payment.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
    return payments.map((payment: any) => PaymentSchema.parse(payment));
  }

  static async update(
    id: PaymentIdType,
    userId: UserIdType,
    data: Partial<UpdatePaymentType>
  ): Promise<PaymentType> {
    await PaymentService.findById(id, userId);

    const payment = await prisma.payment.update({
      where: { id, userId },
      data: { ...data } as Prisma.PaymentUncheckedUpdateInput,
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
      data: { ...data } as Prisma.PaymentUncheckedUpdateInput,
    });

    if (payment.status === PaymentStatus.APPROVED) {
      const creditPackage = await CreditPackageService.findById({
        id: payment.creditPackageId
      });
      await UserService.addCredits(payment.userId, creditPackage.credits);
    }

    return PaymentSchema.parse(payment);
  }

  static async processWebhookUpdate({
    externalReference,
    status,
    paymentGatewayId,
  }: {
    externalReference: string | null | undefined;
    status: string;
    paymentGatewayId: string;
  }): Promise<PaymentType> {
    let payment: PaymentType;

    if (externalReference && typeof externalReference === "string") {
      payment = await this.findById_INTERNAL_USE_ONLY(externalReference);
    } else {
      payment = await this.findByPaymentGatewayId(paymentGatewayId);
    }

    if ((payment.status as string) === PaymentStatus.APPROVED) {
      return payment;
    }

    const newStatus = mapMercadoPagoStatus(status);

    const updatedPayment = await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: newStatus,
        paymentGatewayId,
      },
    });

    // if (newStatus === PaymentStatus.APPROVED) {
    //   const creditPackage = await CreditPackageService.findById({
    //     id: updatedPayment.creditPackageId
    //   });
    //   await UserService.addCredits(
    //     updatedPayment.userId,
    //     creditPackage.credits
    //   );
    // }

    return PaymentSchema.parse(updatedPayment);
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
