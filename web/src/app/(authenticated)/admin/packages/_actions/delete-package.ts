"use server";

import { revalidatePath } from "next/cache";
import { CreditPackageType } from "@gitcards/packages";
import { CreditPackageService } from "@gitcards/core";

export async function deletePackageAction({
  id,
}: {
  id: CreditPackageType["id"];
}) {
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
