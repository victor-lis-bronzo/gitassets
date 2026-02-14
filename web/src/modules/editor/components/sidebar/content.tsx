"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { useEditor } from "../../providers/editor-provider";
import { InputField } from "./input-field";

export function SidebarContent() {
  const { fields } = useEditor();

  return (
    <ScrollArea className="flex-1 p-6">
      <div className="space-y-6">
        {Object.entries(fields).map(([key, value]) => (
          <InputField key={key} name={key} value={value} />
        ))}
      </div>
    </ScrollArea>
  );
}
