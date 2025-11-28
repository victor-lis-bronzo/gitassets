import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { NotFoundError } from "@/errors/not-found";
import { SignUpType } from "@/schemas/auth/sign-up";
import { UserWithoutPasswordType } from "@/schemas/user";
import { NotAuthorizedError } from "@/errors/not-authorized";

export class UserService {
  static async create(data: SignUpType): Promise<UserWithoutPasswordType> {
    const userWithSameEmail = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (userWithSameEmail) {
      throw new NotAuthorizedError("User with same e-mail already exists.");
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(data.password, saltRounds);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        password: hashedPassword,
      },
    });

    const { password, ...userWithoutPassword } = user;

    return userWithoutPassword;
  }

  static async findById(id: string): Promise<UserWithoutPasswordType> {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundError("User not found");
    }

    const { password, ...userWithoutPassword } = user;

    return userWithoutPassword;
  }
}
