import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "@/config/env";
import { InvalidCredentials } from "@/errors/invalid-credentials";
import { SignInType } from "@schemas/auth/sign-in";
import { UserType, UserWithoutPasswordType } from "@schemas/user";
import { AuthCodeService } from "./auth-code";
import { ResendService } from "./resend";

export class AuthService {
  static async signIn({ email, password }: SignInType): Promise<UserType> {
    const user = await prisma.user.findUnique({
      where: { email, isVerified: true },
    });

    if (!user) {
      throw new InvalidCredentials();
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      throw new InvalidCredentials();
    }

    if (!user.isVerified) {
      const code = await AuthCodeService.create(user.id, "ACCOUNT_VALIDATION");
      const emailSent = await ResendService.sendVerificationEmail({
        to: user.email,
        name: user.name || user.email.split("@")[0],
        code: code.code,
      });

      return user;
    }

    return user;
  }

  static generateToken(user: UserWithoutPasswordType) {
    const token = jwt.sign(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      env.JWT_SECRET,
      {
        subject: user.id,
        expiresIn: "7d",
      }
    );

    return token;
  }
}
