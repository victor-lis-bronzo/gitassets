import prisma from "@gitassets/database";
import { NotFoundError } from "@errors/not-found";
import {
  UserIdType,
  UserCardCategoryType,
  CreateUserCardCategoryType,
  UpdateUserCardCategoryType,
  UserCardCategorySchema,
} from "@gitassets/packages";

export class UserCardCategoryService {
  static async create({
    userId,
    data,
  }: {
    userId: UserIdType;
    data: CreateUserCardCategoryType;
  }): Promise<UserCardCategoryType> {
    const category = await prisma.userCardCategory.create({
      data: {
        ...data,
        userId,
      },
    });

    return UserCardCategorySchema.parse(category);
  }

  static async findById({
    id,
    userId,
  }: {
    id: UserCardCategoryType["id"];
    userId: UserIdType;
  }): Promise<UserCardCategoryType> {
    const category = await prisma.userCardCategory.findUnique({
      where: {
        id,
        userId,
      },
    });

    if (!category) {
      throw new NotFoundError("Category not found");
    }

    return UserCardCategorySchema.parse(category);
  }

  static async listByUserId({
    userId,
  }: {
    userId: UserIdType;
  }): Promise<UserCardCategoryType[]> {
    const categories = await prisma.userCardCategory.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return categories.map((cat: any) => UserCardCategorySchema.parse(cat));
  }

  static async update({
    id,
    userId,
    data,
  }: {
    id: UserCardCategoryType["id"];
    userId: UserIdType;
    data: UpdateUserCardCategoryType;
  }): Promise<UserCardCategoryType> {
    await this.findById({ id, userId });

    const updatedCategory = await prisma.userCardCategory.update({
      where: {
        id,
        userId,
      },
      data,
    });

    return UserCardCategorySchema.parse(updatedCategory);
  }

  static async delete({
    id,
    userId,
  }: {
    id: UserCardCategoryType["id"];
    userId: UserIdType;
  }): Promise<void> {
    await this.findById({ id, userId });

    await prisma.userCardCategory.delete({
      where: {
        id,
        userId,
      },
    });
  }
}
