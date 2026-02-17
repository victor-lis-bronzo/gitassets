"use server";

import { revalidatePath } from "next/cache";
import { CardTemplateType } from "@gitcards/packages";
import { CardTemplateService } from "@gitcards/core";

export async function deleteTemplateAction({
  id,
}: {
  id: CardTemplateType["id"];
}) {
  await CardTemplateService.delete({ id })
  .then(() => {
    revalidatePath("/admin/templates");
    return { success: true };
  })
  .catch((e) => {
    console.log(e)
    return { sucess: false }
  })
}
