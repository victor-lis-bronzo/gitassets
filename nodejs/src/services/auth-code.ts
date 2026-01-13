import { prisma } from "@/lib/prisma";
import { BadRequest } from "@/errors/bad-request";
import { InvalidCodeError } from "@/errors/invalid-code";
import { ResendService } from "./resend";
import { AuthCodeType } from "@schemas/auth-code/base";
import { UserType } from "@schemas/user/base";
import { UserService } from "./user";

export class AuthCodeService {
  static async create({
    userId,
    type,
  }: {
    userId: UserType["id"];
    type: AuthCodeType["type"];
  }): Promise<AuthCodeType> {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    // Invalidate previous codes of the same type for this user
    await prisma.authCode.deleteMany({
      where: { userId, type },
    });

    const authCode = await prisma.authCode.create({
      data: {
        code,
        userId,
        type,
        expiresAt,
      },
    });

    return authCode;
  }

  static async validateExistingCode({
    code,
    email,
    type,
  }: {
    code: AuthCodeType["code"];
    email: UserType["email"];
    type: AuthCodeType["type"];
  }): Promise<{ isValid: boolean; user?: UserType }> {
    const authCode = await prisma.authCode.findFirst({
      where: {
        code,
        type,
        user: {
          email,
        },
        expiresAt: { gt: new Date() },
      },
      include: {
        user: true,
      },
    });

    if (!authCode) {
      throw new InvalidCodeError();
    }

    return {
      isValid: true,
      user: authCode.user,
    };
  }
}
