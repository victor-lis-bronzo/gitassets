import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/errors/not-found";
import {
  UserCardIdType,
  UserCardSchema,
  UserCardType,
  CreateUserCardType,
  UpdateUserCardType,
} from "@/schemas/user-card";

export class UserCardService {
  static async create(
    data: CreateUserCardType
  ): Promise<UserCardType> {
    const userCard = await prisma.userCard.create({
      data,
    });

    return UserCardSchema.parse(userCard);
  }

  static async findById(id: UserCardIdType): Promise<UserCardType> {
    const userCard = await prisma.userCard.findUnique({
      where: { id },
    });

    if (!userCard) {
      throw new NotFoundError("User card not found");
    }

    return UserCardSchema.parse(userCard);
  }

  static async findMany(): Promise<UserCardType[]> {
    const userCards = await prisma.userCard.findMany();
    return z.array(UserCardSchema).parse(userCards);
  }

  static async update(
    id: string,
    data: UpdateUserCardType
  ): Promise<UserCardType> {
    await UserCardService.findById(id);

    const userCard = await prisma.userCard.update({
      where: { id },
      data,
    });

    return UserCardSchema.parse(userCard);
  }

  static async delete(id: string): Promise<void> {
    await UserCardService.findById(id);

    await prisma.userCard.delete({
      where: { id },
    });
  }
}
