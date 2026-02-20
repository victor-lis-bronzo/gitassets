"use server";

import { revalidatePath } from "next/cache";
import { CardTemplateType } from "@gitassets/packages";
import { CardTemplateService } from "@gitassets/core";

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
