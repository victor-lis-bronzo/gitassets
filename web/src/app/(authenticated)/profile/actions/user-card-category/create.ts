"use server";

import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { UserCardCategoryService } from "@gitassets/core";
import { revalidatePath } from "next/cache";
import { CreateUserCardCategorySchema } from "@gitassets/packages";

export async function createCategoryAction(formData: FormData) {
  const session = await getServerSession(nextAuthOptions);

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const name = formData.get("name") as string;
  const parsed = CreateUserCardCategorySchema.safeParse({ name });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0].message);
  }

  await UserCardCategoryService.create({
    userId: session.user.id,
    data: parsed.data,
  });

  revalidatePath("/profile");
}
