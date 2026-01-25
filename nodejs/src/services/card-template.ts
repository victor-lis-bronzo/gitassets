import { Prisma } from "@prisma/generated/prisma/client";
import { z } from "zod";
import prisma from "@config/prisma";
import { NotFoundError } from "@errors/not-found";
import {
  CardTemplateIdType,
  CardTemplateSchema,
  CardTemplateType,
  CreateCardTemplateType,
  UpdateCardTemplateType,
  CardTemplateWithUserSchema,
  CardTemplateWithUserType,
} from "@gitcards/packages/schemas/card-template";
import { UserIdType } from "@gitcards/packages/schemas/user";
import { UserService } from "./user";
import { UserCardService } from "./user-card";
import { UserCardType } from "@gitcards/packages/schemas/user-card";
import { isJson } from "@utils";

export class CardTemplateService {
  static async create(
    data: CreateCardTemplateType & { userId: UserIdType }
  ): Promise<CardTemplateType> {
    let fields: any = {};
    if (typeof data.fields === "object") {
      fields = data.fields;
    } else {
      try {
        fields = JSON.parse(data.fields || "{}");
      } catch {
        fields = {};
      }
    }

    const createData: any = { ...data };
    if (data.fields) {
      createData.fields = fields;
    }

    const cardTemplate = await prisma.cardTemplate.create({
      data: createData,
    });

    return CardTemplateSchema.parse(cardTemplate);
  }

  static async findById(id: CardTemplateIdType): Promise<CardTemplateType> {
    const cardTemplate = await prisma.cardTemplate.findUnique({
      where: { id },
    });

    if (!cardTemplate) {
      throw new NotFoundError("Card template not found");
    }

    return CardTemplateSchema.parse(cardTemplate);
  }

  static async findMany(options?: {
    query?: string;
    creditCost?: number;
  }): Promise<CardTemplateWithUserType[]> {
    const where: Prisma.CardTemplateWhereInput = {};

    if (options?.query) {
      where.name = {
        contains: options.query,
        mode: "insensitive",
      };
    }

    if (options?.creditCost !== undefined) {
      if (options.creditCost === 0) {
        where.creditCost = 0;
      } else {
        where.creditCost = {
          lte: options.creditCost,
        };
      }
    }

    const cardTemplates = await prisma.cardTemplate.findMany({
      where,
      include: {
        user: {
          select: {
            name: true,
          },
        },
      },
    });
    return cardTemplates.map((cardTemplate) => CardTemplateWithUserSchema.parse(cardTemplate))
  }

  static async update(
    id: string,
    data: UpdateCardTemplateType
  ): Promise<CardTemplateType> {
    await CardTemplateService.findById(id);

    const updateData: any = { ...data };
    if (data.fields !== null && data.fields !== undefined) {
      let fields = data.fields;
      if (typeof fields === "string") {
        try {
          fields = JSON.parse(fields);
        } catch {
          fields = {};
        }
      }
      updateData.fields = fields;
    }

    const cardTemplate = await prisma.cardTemplate.update({
      where: { id },
      data: {
        ...updateData,
      },
    });

    await UserCardService.updateUserCardsDataByTemplateFields({
      templateId: { id },
    });

    return CardTemplateSchema.parse(cardTemplate);
  }

  // static async updateFields(id: string, fields: any) {
  //   const template = await prisma.cardTemplate.findUnique({
  //     where: { id },
  //   });

  //   if (!template) {
  //     throw new NotFoundError("Card Template not found");
  //   }

  //   let formattedFields: any = {};
  //   if (typeof fields === "object") {
  //     formattedFields = fields;
  //   } else {
  //     try {
  //       formattedFields = JSON.parse(fields || "{}");
  //     } catch {
  //       formattedFields = {};
  //     }
  //   }

  //   return prisma.cardTemplate.update({
  //     where: { id },
  //     data: {
  //       fields: JSON.stringify(formattedFields),
  //     },
  //   });
  // }

  static async delete(id: string): Promise<void> {
    await CardTemplateService.findById(id);

    await prisma.cardTemplate.delete({
      where: { id },
    });
  }

  static async acquireWithCredits(
    cardTemplateId: CardTemplateIdType,
    userId: UserIdType
  ): Promise<UserCardType> {
    const cardTemplate = await CardTemplateService.findById(cardTemplateId);
    await UserService.deductCredits(userId, cardTemplate.creditCost);

    if (!cardTemplate) {
      throw new NotFoundError("Card template not found");
    }

    const userCard = await UserCardService.create(userId, {
      templateId: cardTemplate.id,
      data: cardTemplate.fields || "{}",
    });

    return userCard;
  }
}
