"use client";

import { cn } from "@/lib/utils";
import { EditorSidebarProps } from "../../_types/editor";
import { SidebarHeader } from "./header";
import { SidebarContent } from "./content";
import { SidebarFooter } from "./footer";

export function EditorSidebar({ className, children }: EditorSidebarProps) {
  return (
    <div
      className={cn(
        "w-80 md:w-96 border-l border-border bg-card flex flex-col z-20 shadow-xl overflow-y-auto",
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
    </div>
  );
}
