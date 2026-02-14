"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { useEditor } from "../../providers/editor-provider";
import { InputField } from "./input-field";

export function SidebarContent() {
  const { fields } = useEditor();

  return (
    // @ts-ignore
    <ScrollArea className="flex-1 p-6">
      <div className="space-y-6">
        {Object.entries(fields).map(([key]) => (
          <InputField key={key} name={key} />
        ))}
      </div>
    </ScrollArea>
  );
}
