import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/errors/not-found";
import { InvalidCodeError } from "@/errors/invalid-code"; // Import the new error
import { ResendService } from "./resend";
import { AuthCodeSchema, AuthCodeType } from "@schemas/auth-code/base";
import { AuthCodeTypeType } from "@schemas/auth-code/auth-code-type";
import { VerifyAuthCodeType } from "@schemas/auth-code/verify";
import { UserIdType, UserType } from "@schemas/user";
import { UserService } from "./user";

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

  static async validateExistingCode({
    code,
    email,
    type,
  }: {
    code: AuthCodeType["code"];
    email: UserType["email"];
    type: AuthCodeTypeType;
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
      throw new InvalidCodeError(); // Throw InvalidCodeError
    }

    return {
      isValid: true,
      user: authCode.user,
    };
  }
}
