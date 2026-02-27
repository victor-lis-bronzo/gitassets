"use server";

import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { UserCardCategoryService } from "@gitassets/core";
import { revalidatePath } from "next/cache";
import { UpdateUserCardCategorySchema } from "@gitassets/packages";

export async function updateCategoryAction(id: string, formData: FormData) {
  const session = await getServerSession(nextAuthOptions);

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const name = formData.get("name") as string;
  const parsed = UpdateUserCardCategorySchema.safeParse({ name });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0].message);
  }

  await UserCardCategoryService.update({
    id,
    userId: session.user.id,
    data: parsed.data,
  });

  revalidatePath("/profile");
}
