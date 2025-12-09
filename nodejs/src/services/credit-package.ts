import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/errors/not-found";
import {
  CreditPackageIdType,
  CreditPackageSchema,
  CreditPackageType,
} from "@/schemas/credit-package/base";

export class CreditPackageService {
  static async findById(id: CreditPackageIdType): Promise<CreditPackageType> {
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
    return z.array(CreditPackageSchema).parse(creditPackages);
  }
}
