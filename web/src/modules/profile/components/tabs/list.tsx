// @ts-ignore
// @ts-nocheck
"use client";

import { TabsList } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export const ProfileTabsList = ({ className, children }: { className?: string; children: ReactNode }) => {
  return (
    <div className="w-full overflow-x-auto pb-2 mb-6">
      <TabsList className={cn("bg-transparent p-0 gap-6 h-auto", className)}>
        {children}
      </TabsList>
    </div>
  );
};