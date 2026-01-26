import { z } from "zod";
import prisma from "@gitcards/database";
import { NotFoundError } from "@errors/not-found";
import {
  CreditPackageSchema,
  CreditPackageType,
} from "@gitcards/packages/schemas/credit-package/base";

export class CreditPackageService {
  static async findById(id: CreditPackageType["id"]): Promise<CreditPackageType> {
    const creditPackage = await prisma.creditPackage.findUnique({
      where: { id },
    });

    if (!creditPackage) {
      throw new NotFoundError("Credit package not found");
    }

    return CreditPackageSchema.parse(creditPackage);
  }

  static async findMany(): Promise<CreditPackageType[]> {
    const creditPackages = await prisma.creditPackage.findMany();
    return creditPackages.map((creditPackage) => CreditPackageSchema.parse(creditPackage));
  }
}
