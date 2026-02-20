import prisma from "@gitassets/database";
import { InvalidCodeError } from "@errors/invalid-code";
import { AuthCodeType } from "@gitassets/packages";
import { UserType } from "@gitassets/packages";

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

  static async findValidCode({
    email,
    type,
  }: {
    email: UserType["email"];
    type: AuthCodeType["type"];
  }): Promise<{ code?: AuthCodeType["code"] | null; expiresAt?: Date | null }> {
    const authCode = await prisma.authCode.findFirst({
      where: {
        type,
        user: {
          email,
        },
        expiresAt: { gt: new Date() },
      },
    });
    return {
      code: authCode?.code,
      expiresAt: authCode?.expiresAt,
    };
  }
}
