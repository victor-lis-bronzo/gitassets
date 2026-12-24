"use server";

import { requireAdmin } from "@/utils/auth/require-admin";
import { revalidatePath } from "next/cache";
import { CardTemplateCategoryIdType } from "@gitassets/packages";
import { CardTemplateCategoryService } from "@gitassets/core";

export async function deleteCategoryAction({
  id,
}: {
  id: CardTemplateCategoryIdType;
}) {
  await requireAdmin();

  await CardTemplateCategoryService.delete(id)
  .then(() => {
    revalidatePath("/admin/categories");
    revalidatePath("/admin/templates");
    return { success: true };
  })
  .catch((e) => {
    console.error(e)
    return { success: false }
  })
}
