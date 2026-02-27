"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { UserCardService } from "@gitassets/core";

export async function updateUserCardCategoryAction(
  cardId: string,
  categoryId: string | null,
) {
  const session = await getServerSession(nextAuthOptions);

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  await UserCardService.update({
    id: cardId,
    userId: session.user.id,
    data: {
      categoryId: categoryId,
    },
  });

  revalidatePath("/profile");
}
