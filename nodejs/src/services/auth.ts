import prisma from "@gitcards/database";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "@config/env";
import { SignInType } from "@gitcards/packages/schemas/auth";
import { UserType, UserWithoutPasswordType } from "@gitcards/packages/schemas/user";
import { AuthCodeService } from "./auth-code";
import { InvalidCredentials } from "@errors/invalid-credentials";

export class AuthService {
  static async signIn({ email, password }: SignInType): Promise<UserType> {
    console.log("AuthService.signIn called with:", { email, password });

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
          id: user.id,
          name: user.name,
          email: user.email,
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
