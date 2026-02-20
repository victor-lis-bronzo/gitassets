import { z } from "zod";
import prisma from "@gitassets/database";
import { NotFoundError } from "@errors/not-found";
import {
  CreditPackageSchema,
  CreditPackageType,
  CreateCreditPackageType,
  UpdateCreditPackageType,
} from "@gitassets/packages";

export class CreditPackageService {
  static async findById({ id }: { id: CreditPackageType["id"] }): Promise<CreditPackageType> {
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
    return creditPackages.map((creditPackage: any) => CreditPackageSchema.parse(creditPackage));
  }

  static async create({ data }: { data: CreateCreditPackageType }): Promise<CreditPackageType> {
    const creditPackage = await prisma.creditPackage.create({
      data,
    });

    return CreditPackageSchema.parse(creditPackage);
  }

  static async update({
    id,
    data,
  }: {
    id: CreditPackageType["id"];
    data: UpdateCreditPackageType;
  }): Promise<CreditPackageType> {
    await CreditPackageService.findById({ id });

    const creditPackage = await prisma.creditPackage.update({
      where: { id },
      data,
    });

    return CreditPackageSchema.parse(creditPackage);
  }

  static async delete({ id }: { id: CreditPackageType["id"] }): Promise<void> {
    await CreditPackageService.findById({ id });

    await prisma.creditPackage.delete({
      where: { id },
    });
  }
}
