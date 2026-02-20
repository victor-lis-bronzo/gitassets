import prisma, { Prisma } from "@gitassets/database";
import { NotFoundError } from "@errors/not-found";
import {
  CardTemplateIdType,
  CardTemplateSchema,
  CardTemplateType,
  CreateCardTemplateType,
  UpdateCardTemplateType,
  CardTemplateWithUserSchema,
  CardTemplateWithUserType,
} from "@gitassets/packages";
import { UserIdType } from "@gitassets/packages";
import { UserCardType } from "@gitassets/packages";
import { UserService } from "./user";
import { UserCardService } from "./user-card";

export class CardTemplateService {
  static async create(
    data: CreateCardTemplateType & { userId: UserIdType },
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

  static async findById(
    id: CardTemplateIdType,
  ): Promise<CardTemplateWithUserType> {
    const cardTemplate = await prisma.cardTemplate.findUnique({
      where: { id },
      include: {
        category: true,
        user: {
          select: {
            name: true,
          },
        },
      },
    });

    if (!cardTemplate) {
      throw new NotFoundError("Card template not found");
    }

    return CardTemplateWithUserSchema.parse(cardTemplate);
  }

  static async findMany(options?: {
    query?: string;
    creditCost?: CardTemplateWithUserType["creditCost"];
    categoryId?: CardTemplateWithUserType["categoryId"];
    visibility?: CardTemplateWithUserType["visibility"];
  }): Promise<CardTemplateWithUserType[]> {
    const where: Prisma.CardTemplateWhereInput = {};

    if (options?.query) {
      where.OR = [
        { name: { contains: options.query, mode: "insensitive" } },
        { description: { contains: options.query, mode: "insensitive" } },
      ];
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

    if (options?.categoryId) {
      where.categoryId = options.categoryId;
    }

    if (options?.visibility !== undefined) {
      where.visibility = options.visibility;
    }

    const cardTemplates = await prisma.cardTemplate.findMany({
      where,
      include: {
        user: {
          select: {
            name: true,
          },
        },
        category: true,
      },
    });

    return cardTemplates as CardTemplateWithUserType[];
  }

  static async update(
    id: string,
    data: UpdateCardTemplateType,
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
      templateId: id,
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

  static async delete({ id }: { id: CardTemplateIdType }): Promise<void> {
    await CardTemplateService.findById(id);

    await prisma.cardTemplate.delete({
      where: { id },
    });
  }

  static async acquireWithCredits({
    cardTemplateId,
    userId,
  }: {
    cardTemplateId: CardTemplateIdType;
    userId: UserIdType;
  }): Promise<UserCardType> {
    const cardTemplate = await CardTemplateService.findById(cardTemplateId);
    await UserService.deductCredits(userId, cardTemplate.creditCost);

    if (!cardTemplate) {
      throw new NotFoundError("Card template not found");
    }

    let userCardData: Record<string, any> = {};
    if (cardTemplate.fields) {
      if (typeof cardTemplate.fields === "string") {
        try {
          userCardData = JSON.parse(cardTemplate.fields);
        } catch (error) {
          console.error("Failed to parse cardTemplate.fields string:", error);
          userCardData = {};
        }
      } else if (typeof cardTemplate.fields === "object") {
        userCardData = cardTemplate.fields;
      }
    }

    const userCard = await UserCardService.create(userId, {
      templateId: cardTemplate.id,
      data: userCardData,
    });

    return userCard;
  }
}
