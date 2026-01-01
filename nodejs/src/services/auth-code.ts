import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/errors/not-found";
import { NotAuthorizedError } from "@/errors/not-authorized";
import { ResendService } from "./resend";
import { AuthCodeSchema, AuthCodeType } from "@schemas/auth-code/base";
import { AuthCodeTypeType } from "@schemas/auth-code/auth-code-type";
import { VerifyAuthCodeType } from "@schemas/auth-code/verify";
import { UserIdType } from "@schemas/user";

export class AuthCodeService {
  static async create(
    userId: UserIdType,
    type: AuthCodeTypeType
  ): Promise<AuthCodeType> {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    // Invalidate previous codes of the same type for this user
    // await prisma.authCode.deleteMany({
    //   where: { userId, type },
    // });

    const authCode = await prisma.authCode.create({
      data: {
        code,
        userId,
        type,
        expiresAt,
      },
    });

    return AuthCodeSchema.parse(authCode);
  }

  static async compareCodes({
    code,
    email,
    type,
  }: VerifyAuthCodeType): Promise<{ isValid: boolean }> {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new NotFoundError("User not found");

    const authCode = await prisma.authCode.findFirst({
      where: {
        userId: user.id,
        type,
        expiresAt: {
          gt: new Date(),
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    if (!authCode) {
      throw new NotAuthorizedError("Invalid or expired code");
    }

    // await prisma.authCode.delete({ where: { id: authCode.id } });

    return {
      isValid: authCode.code === code,
    };
  }

  static async validateExistingCode(code: AuthCodeType["code"]) {
    const authCode = await prisma.authCode.findFirst({ 
      where: { 
        code,
        expiresAt: { gt: new Date() }
      }
    });

    if (!authCode) {
      throw new NotAuthorizedError("Invalid or expired code");
    }

    return AuthCodeSchema.parse(authCode);
  }
}
