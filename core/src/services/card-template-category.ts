import prisma from "@gitassets/database";
import { NotFoundError } from "@errors/not-found";
import {
  CardTemplateCategorySchema,
  CardTemplateCategoryType,
  CreateCardTemplateCategoryType,
  UpdateCardTemplateCategoryType,
  CardTemplateCategoryIdType,
} from "@gitassets/packages";

export class CardTemplateCategoryService {
  static async create(
    data: CreateCardTemplateCategoryType
  ): Promise<CardTemplateCategoryType> {
    const category = await prisma.cardTemplateCategory.create({
      data,
    });

    return CardTemplateCategorySchema.parse(category);
  }

  static async findById(
    id: CardTemplateCategoryIdType
  ): Promise<CardTemplateCategoryType> {
    const category = await prisma.cardTemplateCategory.findUnique({
      where: { id },
    });

    if (!category) {
      throw new NotFoundError("Category not found");
    }

    return CardTemplateCategorySchema.parse(category);
  }

  static async findMany(): Promise<CardTemplateCategoryType[]> {
    const categories = await prisma.cardTemplateCategory.findMany({
      orderBy: { createdAt: "desc" },
    });

    return categories.map((category: any) =>
      CardTemplateCategorySchema.parse(category)
    );
  }

  static async update(
    id: CardTemplateCategoryIdType,
    data: UpdateCardTemplateCategoryType
  ): Promise<CardTemplateCategoryType> {
    await CardTemplateCategoryService.findById(id);

    const category = await prisma.cardTemplateCategory.update({
      where: { id },
      data,
    });

    return CardTemplateCategorySchema.parse(category);
  }

  static async delete(id: CardTemplateCategoryIdType): Promise<void> {
    await CardTemplateCategoryService.findById(id);

    await prisma.cardTemplateCategory.delete({
      where: { id },
    });
  }
}
