import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "@/config/env";
import { User } from "@prisma/client";
import { InvalidCredentials } from "@/errors/invalid-credentials";

export class AuthService {
  static async signIn({ email, password }: { email: string; password: string }) {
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

  static generateToken(user: User) {
    const token = jwt.sign({ id: user.id }, env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return token;
  }
}
