// @ts-ignore
// @ts-nocheck
"use client";

import { TabsContent } from "@/components/ui/tabs";
import { ReactNode } from "react";

export const ProfileTabsContent = ({ value, children }: { value: string; children: ReactNode }) => {
  return (
    <TabsContent value={value} className="mt-0 focus-visible:outline-none focus-visible:ring-0">
      {children}
    </TabsContent>
  );
};