import prisma from "@gitassets/database";

/**
 * Tests that need PostgreSQL run only when TEST_DATABASE_URL points to a
 * migrated, disposable database. CI always sets it, so there they never skip.
 */
export const hasDatabase = Boolean(process.env.TEST_DATABASE_URL);

if (process.env.CI && !hasDatabase) {
  throw new Error("TEST_DATABASE_URL is required in CI");
}

export async function createPendingPayment({ credits = 100 } = {}) {
  const suffix = crypto.randomUUID();
  const user = await prisma.user.create({
    data: { email: `${suffix}@example.com`, password: "not-a-real-hash" },
  });
  const creditPackage = await prisma.creditPackage.create({
    data: { name: `Package ${suffix}`, price: 5, credits },
  });
  const payment = await prisma.payment.create({
    data: {
      amount: creditPackage.price,
      userId: user.id,
      creditPackageId: creditPackage.id,
      paymentGatewayId: `gateway-${suffix}`,
    },
  });

  return { user, creditPackage, payment };
}

export async function creditsOf(userId: string) {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  return user.credits;
}
