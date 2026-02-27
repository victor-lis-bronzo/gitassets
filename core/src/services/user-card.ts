import prisma from "@gitassets/database";
import { NotFoundError } from "@errors/not-found";
import {
  UserCardCategoryType,
  UserCardIdType,
  UserCardSchema,
  UserCardType,
  CreateUserCardType,
  UpdateUserCardType,
  GetUserCardsResponseSchema,
  GetUserCardsResponseType,
  GetUserCardResponseSchema,
  GetUserCardResponseType,
  CardTemplateIdType,
} from "@gitassets/packages";

import { UserIdType } from "@gitassets/packages";

export class UserCardService {
  static async create(
    userId: UserIdType,
    data: CreateUserCardType,
  ): Promise<UserCardType> {
    const userCard = await prisma.userCard.create({
      data: {
        ...data,
        userId,
      },
      include: {
        template: {
          include: {
            category: true,
          },
        },
      },
    });

    return UserCardSchema.parse(userCard);
  }

  static async findById(
    id: UserCardIdType,
    userId: UserIdType,
  ): Promise<GetUserCardResponseType["userCard"]> {
    const userCard = await prisma.userCard.findUnique({
      where: {
        id,
        userId,
      },
      include: {
        template: true,
      },
    });

    if (!userCard) {
      throw new NotFoundError("User card not found");
    }

    return GetUserCardResponseSchema.parse({ userCard }).userCard;
  }

  static async findMany({
    userId,
    userCardCategoryId,
  }: {
    userId: UserIdType;
    userCardCategoryId?: UserCardCategoryType["id"] | "none";
  }): Promise<GetUserCardsResponseType["userCards"]> {
    const userCards = await prisma.userCard.findMany({
      where: {
        userId: userId,
        ...(userCardCategoryId === "none"
          ? { categoryId: null }
          : userCardCategoryId
            ? { categoryId: userCardCategoryId }
            : {}),
      },
      include: {
        template: {
          include: {
            category: true,
          },
        },
      },
    });
    return GetUserCardsResponseSchema.parse({ userCards }).userCards;
  }

  static async updateUserCardsDataByTemplateFields({
    templateId,
  }: {
    templateId: CardTemplateIdType;
  }): Promise<void> {
    const template = await prisma.cardTemplate.findUnique({
      where: { id: templateId },
    });

    if (!template) {
      throw new NotFoundError("Card template not found");
    }

    let templateFieldKeys: string[] = [];

    if (template.fields) {
      let parsedFields: any = template.fields;

      if (typeof template.fields === "string") {
        try {
          parsedFields = JSON.parse(template.fields);
        } catch {
          parsedFields = null;
        }
      }

      if (parsedFields) {
        if (Array.isArray(parsedFields)) {
          // If it's an array, we expect objects with a "key" property
          templateFieldKeys = parsedFields
            .map((f: any) => f.key)
            .filter(Boolean);
        } else if (typeof parsedFields === "object") {
          // If it's an object, we use the keys
          templateFieldKeys = Object.keys(parsedFields);
        }
      }
    }

    const userCards = await prisma.userCard.findMany({
      where: { templateId: templateId },
    });

    for (const userCard of userCards) {
      let userCardData: Record<string, any> = {};

      try {
        if (typeof userCard.data === "string") {
          const parsed = JSON.parse(userCard.data);
          if (parsed && typeof parsed === "object") {
            userCardData = parsed;
          }
        } else if (userCard.data && typeof userCard.data === "object") {
          userCardData = userCard.data as Record<string, any>;
        }
      } catch (error) {
        console.error("Error parsing userCard.data:", error);
        userCardData = {};
      }

      let updated = false;
      for (const key of templateFieldKeys) {
        if (!(key in userCardData)) {
          userCardData[key] = "";
          updated = true;
        }
      }

      for (const key in userCardData) {
        if (!templateFieldKeys.includes(key)) {
          delete userCardData[key];
          updated = true;
        }
      }

      if (updated) {
        try {
          await prisma.userCard.update({
            where: { id: userCard.id },
            data: { data: userCardData },
          });
          console.log(`User card ${userCard.id} data updated`);
        } catch (error) {
          console.error(`Error updating user card ${userCard.id} data`, error);
        }
      }
    }
  }

  static async findManyByTemplateId(
    templateId: CardTemplateIdType,
  ): Promise<UserCardType[]> {
    const userCards = await prisma.userCard.findMany({
      where: { templateId },
    });

    return userCards.map((userCard: any) => UserCardSchema.parse(userCard));
  }

  static async update({
    id,
    userId,
    data,
  }: {
    id: UserCardType["id"];
    userId: UserIdType;
    data: UpdateUserCardType;
  }): Promise<GetUserCardResponseType["userCard"]> {
    await UserCardService.findById(id as string, userId);

    const userCard = await prisma.userCard.update({
      where: {
        id,
        userId,
      },
      data: data,
      include: {
        template: true,
      },
    });

    return GetUserCardResponseSchema.parse({ userCard }).userCard;
  }

  static async delete(id: string, userId: UserIdType): Promise<void> {
    await UserCardService.findById(id, userId);

    await prisma.userCard.delete({
      where: { id, userId },
    });
  }

  static async getGuestCardSvgData(userCardId: UserCardIdType): Promise<{
    svgTemplate: string;
    data: Record<string, string | number | boolean | null>;
  }> {
    const userCard = await prisma.userCard.findUnique({
      where: { id: userCardId },
      include: {
        template: true,
      },
    });

    if (!userCard) {
      throw new NotFoundError("User card not found");
    }

    const cardData =
      typeof userCard.data === "string"
        ? JSON.parse(userCard.data)
        : userCard.data;

    return {
      svgTemplate: userCard.template.svgContent,
      data: cardData,
    };
  }
}
