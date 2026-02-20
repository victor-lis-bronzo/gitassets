import prisma from "@gitassets/database";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "@config/env";
import { SignInType } from "@gitassets/packages";
import { UserType, UserWithoutPasswordType } from "@gitassets/packages";
import { AuthCodeService } from "./auth-code";
import { InvalidCredentials } from "@errors/invalid-credentials";

export class AuthService {
  static async signIn({ email, password }: SignInType): Promise<UserType> {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new InvalidCredentials();
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      throw new InvalidCredentials();
    }

    return user;
  }

  static async signInWithCode({
    email,
    code,
  }: {
    email: string;
    code: string;
  }): Promise<UserType | null> {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new InvalidCredentials();
    }

    const isCodeValid = await AuthCodeService.validateExistingCode({
      code,
      email: email,
      type: "LOGIN",
    });

    if (!isCodeValid) {
      throw new InvalidCredentials();
    }

    return user;
  }

  static generateToken(user: UserWithoutPasswordType) {
    const token = jwt.sign(
      {
        user: {
          ...user,
        },
      },
      env.JWT_SECRET,
      {
        subject: user.id,
        expiresIn: "7d",
      },
    );

    return token;
  }
}
