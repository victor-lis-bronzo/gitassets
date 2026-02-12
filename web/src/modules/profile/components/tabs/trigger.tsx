// @ts-ignore
// @ts-nocheck
"use client";

import { TabsTrigger } from "@/components/ui/tabs";
import { ReactNode } from "react";

export const ProfileTabsTrigger = ({ value, children }: { value: string; children: ReactNode }) => {
  return (
    <TabsTrigger
      value={value}
      className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-0 py-2 font-medium text-muted-foreground hover:text-foreground transition-all"
    >
      {children}
    </TabsTrigger>
  );
};