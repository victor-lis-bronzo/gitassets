"use server";

import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { UserCardCategoryService } from "@gitassets/core";
import { revalidatePath } from "next/cache";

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
