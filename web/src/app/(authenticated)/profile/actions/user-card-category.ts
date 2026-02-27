"use server";

import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { UserCardCategoryService } from "@gitassets/core";
import { revalidatePath } from "next/cache";

export async function createCategoryAction(formData: FormData) {
  const session = await getServerSession(nextAuthOptions);

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const name = formData.get("name") as string;
  if (!name || name.trim().length === 0) {
    throw new Error("Category name is required");
  }

  await UserCardCategoryService.create({
    userId: session.user.id,
    data: { name },
  });

  revalidatePath("/profile");
}

export async function updateCategoryAction(id: string, formData: FormData) {
  const session = await getServerSession(nextAuthOptions);

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const name = formData.get("name") as string;
  if (!name || name.trim().length === 0) {
    throw new Error("Category name is required");
  }

  await UserCardCategoryService.update({
    id,
    userId: session.user.id,
    data: { name },
  });

  revalidatePath("/profile");
}

export async function deleteCategoryAction(id: string) {
  const session = await getServerSession(nextAuthOptions);

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  await UserCardCategoryService.delete({
    id,
    userId: session.user.id,
  });

  revalidatePath("/profile");
}
