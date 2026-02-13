import prisma from "@gitcards/database";
import { NotFoundError } from "@errors/not-found";
import {
  UserCardIdType,
  UserCardSchema,
  UserCardType,
  CreateUserCardType,
  UpdateUserCardType,
  GetUserCardsResponseSchema,
  GetUserCardsResponseType,
  GetUserCardResponseSchema,
  GetUserCardResponseType,
} from "@gitcards/packages";

import { UserIdType } from "@gitcards/packages";
import { CardTemplateType } from "@gitcards/packages";

export class UserCardService {
  static async create(
    userId: UserIdType,
    data: CreateUserCardType
  ): Promise<UserCardType> {
    const userCard = await prisma.userCard.create({
      data: {
        ...data,
        userId,
      },
    });

    return UserCardSchema.parse(userCard);
  }

  static async findById(
    id: UserCardIdType,
    userId: UserIdType
  ): Promise<GetUserCardResponseType["userCard"]> {
    const userCard = await prisma.userCard.findUnique({
      where: { id, userId },
      include: {
        template: true,
      },
    });

    if (!userCard) {
      throw new NotFoundError("User card not found");
    }

    return GetUserCardResponseSchema.parse({ userCard }).userCard;
  }

  static async findMany(
    userId: UserIdType
  ): Promise<GetUserCardsResponseType["userCards"]> {
    const userCards = await prisma.userCard.findMany({
      where: { userId },
      include: {
        template: {
          select: {
            svgContent: true,
            name: true,
            fields: true,
            category: {
              select: {
                id: true,
                name: true,
              }
            }
          },
        },
      },
    });
    return GetUserCardsResponseSchema.parse({ userCards }).userCards;
  }

  static async updateUserCardsDataByTemplateFields({
    templateId,
  }: {
    templateId: Pick<CardTemplateType, "id">;
  }): Promise<void> {
    const template = await prisma.cardTemplate.findUnique({
      where: { id: templateId.id },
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
           templateFieldKeys = parsedFields.map((f: any) => f.key).filter(Boolean);
        } else if (typeof parsedFields === "object") {
           // If it's an object, we use the keys
           templateFieldKeys = Object.keys(parsedFields);
        }
      }
    }

    const userCards = await prisma.userCard.findMany({
      where: { templateId: templateId.id },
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
    templateId: string
  ): Promise<UserCardType[]> {
    const userCards = await prisma.userCard.findMany({
      where: { templateId },
    });

    return userCards.map((userCard: any) => UserCardSchema.parse(userCard));
  }

  static async update(
    id: string,
    userId: UserIdType,
    data: UpdateUserCardType
  ): Promise<GetUserCardResponseType["userCard"]> {
    await UserCardService.findById(id, userId);

    const userCard = await prisma.userCard.update({
      where: { id, userId },
      data,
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

  static async getGuestCardSvgData(
    userCardId: UserCardIdType
  ): Promise<{ svgContent: string; data: Record<string, any> }> {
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
      svgContent: userCard.template.svgContent,
      data: cardData,
    };
  }
}
