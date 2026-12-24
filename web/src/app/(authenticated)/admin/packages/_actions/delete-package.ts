"use server";

import { requireAdmin } from "@/utils/auth/require-admin";
import { revalidatePath } from "next/cache";
import { CreditPackageType } from "@gitassets/packages";
import { CreditPackageService } from "@gitassets/core";

export async function deletePackageAction({
  id,
}: {
  id: CreditPackageType["id"];
}) {
  await requireAdmin();

  await CreditPackageService.delete({ id })
  .then(() => {
    revalidatePath("/admin/packages");
    return { success: true };
  })
  .catch((e) => {
    console.error(e)
    return { success: false }
  })
}
