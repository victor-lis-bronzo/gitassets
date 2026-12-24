"use server";

import { requireAdmin } from "@/utils/auth/require-admin";
import { revalidatePath } from "next/cache";
import { UserIdType } from "@gitassets/packages";
import { UserService } from "@gitassets/core";

export async function deleteUserAction({
  id,
}: {
  id: UserIdType;
}) {
  await requireAdmin();

  await UserService.delete(id)
  .then(() => {
    revalidatePath("/admin/users");
    return { success: true };
  })
  .catch((e) => {
    console.error(e)
    return { success: false }
  })
}
