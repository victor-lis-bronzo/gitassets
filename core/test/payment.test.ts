import prisma from "@gitassets/database";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { PaymentService } from "@/services/payment";
import { createPendingPayment, creditsOf, hasDatabase } from "./database";

describe.skipIf(!hasDatabase)("PaymentService.processWebhookUpdate", () => {
  beforeAll(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
  });
  afterAll(() => prisma.$disconnect());

  const notify = (paymentGatewayId: string, status: string) =>
    PaymentService.processWebhookUpdate({
      externalReference: null,
      status,
      paymentGatewayId,
    });

  it("approves the payment and adds the package credits", async () => {
    const { user, payment } = await createPendingPayment({ credits: 50 });

    const updated = await notify(payment.paymentGatewayId!, "approved");

    expect(updated.status).toBe("APPROVED");
    expect(await creditsOf(user.id)).toBe(50);
  });

  it("finds the payment by external reference when there is one", async () => {
    const { user, payment } = await createPendingPayment({ credits: 50 });

    await PaymentService.processWebhookUpdate({
      externalReference: payment.id,
      status: "approved",
      paymentGatewayId: `other-${payment.id}`,
    });

    expect(await creditsOf(user.id)).toBe(50);
  });

  it("adds the credits once when the same approval arrives concurrently", async () => {
    // Several rounds, because a single one can pass by luck.
    for (let round = 0; round < 10; round += 1) {
      const { user, payment } = await createPendingPayment({ credits: 100 });

      const results = await Promise.all(
        Array.from({ length: 5 }, () =>
          notify(payment.paymentGatewayId!, "approved"),
        ),
      );

      expect(results.map((result) => result.status)).toEqual(
        Array(5).fill("APPROVED"),
      );
      expect(await creditsOf(user.id)).toBe(100);
    }
  });

  it("adds the credits once when the approval is repeated later", async () => {
    const { user, payment } = await createPendingPayment({ credits: 100 });

    await notify(payment.paymentGatewayId!, "approved");
    await notify(payment.paymentGatewayId!, "approved");

    expect(await creditsOf(user.id)).toBe(100);
  });

  it("does not approve the payment if adding the credits fails", async () => {
    const { user, payment } = await createPendingPayment({ credits: 100 });
    // The largest value the column accepts, so the increment overflows.
    await prisma.user.update({
      where: { id: user.id },
      data: { credits: 2_147_483_647 },
    });

    await expect(
      notify(payment.paymentGatewayId!, "approved"),
    ).rejects.toThrow();

    const stored = await prisma.payment.findUniqueOrThrow({
      where: { id: payment.id },
    });
    expect(stored.status).toBe("PENDING");
  });

  it.each([
    ["rejected", "REJECTED"],
    ["cancelled", "CANCELLED"],
    ["in_process", "PENDING"],
  ])("maps %s to %s without adding credits", async (status, expected) => {
    const { user, payment } = await createPendingPayment();

    const updated = await notify(payment.paymentGatewayId!, status);

    expect(updated.status).toBe(expected);
    expect(await creditsOf(user.id)).toBe(0);
  });

  it("does not move an approved payment back", async () => {
    const { user, payment } = await createPendingPayment({ credits: 100 });

    await notify(payment.paymentGatewayId!, "approved");
    const updated = await notify(payment.paymentGatewayId!, "in_process");

    expect(updated.status).toBe("APPROVED");
    expect(await creditsOf(user.id)).toBe(100);
  });

  it("rejects a notification for an unknown payment", async () => {
    await expect(notify("unknown", "approved")).rejects.toThrow(
      "Payment not found",
    );
  });
});
