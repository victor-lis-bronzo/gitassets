import prisma from "@gitassets/database";
import bcrypt from "bcrypt";
import { NotFoundError } from "@errors/not-found";
import { SignUpType } from "@gitassets/packages";
import {
  UserIdType,
  UserType,
  UserWithoutPasswordType,
  UpdateProfileType,
} from "@gitassets/packages";
import { NotAuthorizedError } from "@errors/not-authorized";
import { InsufficientCreditsError } from "@errors/insufficient-credits";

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

  static async update({
    id,
    data,
  }: {
    id: UserIdType;
    data: UpdateProfileType;
  }): Promise<UserWithoutPasswordType> {
    const updateData: any = {
      name: data.name,
      email: data.email,
    };

    if (data.password && data.password.length > 0) {
      const saltRounds = 10;
      updateData.password = await bcrypt.hash(data.password, saltRounds);
    }

    if (data.email) {
      const userWithSameEmail = await prisma.user.findFirst({
        where: {
          email: data.email,
          id: { not: id },
        },
      });

      if (userWithSameEmail) {
        throw new NotAuthorizedError("User with same e-mail already exists.");
      }
    }

    const user = await prisma.user.update({
      where: { id },
      data: updateData,
    });

    const { password, ...userWithoutPassword } = user;

    return userWithoutPassword;
  }

  static async findMany(): Promise<UserWithoutPasswordType[]> {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
    });

    return users.map(({ password, ...user }) => user);
  }

  static async delete(id: UserIdType): Promise<void> {
    await prisma.user.delete({
      where: { id },
    });
  }

  static async update_ADMIN(
    id: UserIdType,
    data: Partial<UpdateProfileType & { credits: number; role: any; isVerified: boolean }>
  ): Promise<UserWithoutPasswordType> {
    const updateData: any = {
      name: data.name,
      email: data.email,
      credits: data.credits,
      role: data.role,
      isVerified: data.isVerified,
    };

    if (data.password && data.password.length > 0) {
      const saltRounds = 10;
      updateData.password = await bcrypt.hash(data.password, saltRounds);
    }

    const user = await prisma.user.update({
      where: { id },
      data: updateData,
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

  static async getUserByEmail(
    email: UserType["email"]
  ): Promise<UserWithoutPasswordType["id"] | null> {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    return user ? user.id : null;
  }

  static async addCredits(
    id: UserIdType,
    amount: number
  ): Promise<UserWithoutPasswordType> {
    const user = await prisma.user.update({
      where: { id },
      data: {
        credits: {
          increment: amount,
        },
      },
    });

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static async deductCredits(
    id: UserIdType,
    amount: number
  ): Promise<UserWithoutPasswordType> {
    const user = await UserService.findById(id);

    if (user.credits < amount) {
      throw new InsufficientCreditsError();
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: {
        credits: {
          decrement: amount,
        },
      },
    });

    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  }

  static async verifyUser({
    id,
    email,
  }: {
    id?: UserIdType;
    email?: UserType["email"];
  }): Promise<UserWithoutPasswordType> {
    const userExists = await prisma.user.findFirst({
      where: {
        OR: [{ id }, { email }],
      },
    });

    if (!userExists) {
      throw new NotFoundError("User not found");
    }

    const user = await prisma.user.update({
      where: {
        id: userExists.id,
      },
      data: {
        isVerified: true,
      },
    });

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
