import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/errors/not-found";
import {
  CardTemplateIdType,
  CardTemplateSchema,
  CardTemplateType,
  CreateCardTemplateType,
  UpdateCardTemplateType,
} from "@/schemas/card-template";
import { UserIdType } from "@/schemas/user";

export class CardTemplateService {
  static async create(
    data: CreateCardTemplateType & { userId: UserIdType }
  ): Promise<CardTemplateType> {
    const cardTemplate = await prisma.cardTemplate.create({
      data,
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

  static async findMany(): Promise<CardTemplateType[]> {
    const cardTemplates = await prisma.cardTemplate.findMany();
    return z.array(CardTemplateSchema).parse(cardTemplates);
  }

  static async update(
    id: string,
    data: UpdateCardTemplateType
  ): Promise<CardTemplateType> {
    await CardTemplateService.findById(id);

    const cardTemplate = await prisma.cardTemplate.update({
      where: { id },
      data,
    });

    return CardTemplateSchema.parse(cardTemplate);
  }

  static async delete(id: string): Promise<void> {
    await CardTemplateService.findById(id);

    await prisma.cardTemplate.delete({
      where: { id },
    });
  }
}
