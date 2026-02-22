"use client";

import { cn } from "@/lib/utils";
import { EditorSidebarProps } from "../../_types/editor";
import { SidebarHeader } from "./header";
import { SidebarContent } from "./content";
import { SidebarFooter } from "./footer";

import { useEditor } from "../../providers/editor-provider";

export function EditorSidebar({ className, children }: EditorSidebarProps) {
  const { save } = useEditor();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
      className={cn(
        "w-80 md:w-96 border-l border-border bg-card flex flex-col z-20 shadow-xl overflow-y-auto max-md:w-full",
        className,
      )}
    >
      {children || (
        <>
          <SidebarHeader />
          <SidebarContent />
          <SidebarFooter />
        </>
      )}
    </form>
  );
}
