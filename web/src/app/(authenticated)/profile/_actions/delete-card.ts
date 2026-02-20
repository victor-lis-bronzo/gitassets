"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { UserCardType } from "@gitassets/packages";
import { UserCardService } from "@gitassets/core";

export async function deleteCardAction({
  id,
}: {
  id: UserCardType["id"];
}) {
  const session = await getServerSession(nextAuthOptions);

  if (!session || !session.user || !session.user.id) {
    return { success: false, error: "Usuário não autenticado." };
  }

  try {
    await UserCardService.delete(id, session.user.id);
    revalidatePath("/profile");
    return { success: true };
  } catch (e) {
    console.error(e);
    return { success: false };
  }
}
