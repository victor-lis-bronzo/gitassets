import prisma from "@gitassets/database";
import { afterAll, describe, expect, it } from "vitest";
import { UserService } from "@/services/user";
import { createPendingPayment, creditsOf, hasDatabase } from "./database";

describe.skipIf(!hasDatabase)("UserService credits", () => {
  afterAll(() => prisma.$disconnect());

  it("adds and deducts credits", async () => {
    const { user } = await createPendingPayment();

    await UserService.addCredits(user.id, 30);
    await UserService.deductCredits(user.id, 10);

    expect(await creditsOf(user.id)).toBe(20);
  });

  it("refuses to deduct more than the balance", async () => {
    const { user } = await createPendingPayment();
    await UserService.addCredits(user.id, 5);

    await expect(UserService.deductCredits(user.id, 6)).rejects.toThrow();

    expect(await creditsOf(user.id)).toBe(5);
  });

  it("does not return the password hash", async () => {
    const { user } = await createPendingPayment();

    expect(await UserService.addCredits(user.id, 1)).not.toHaveProperty(
      "password",
    );
  });
});
