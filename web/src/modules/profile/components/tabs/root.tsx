// @ts-ignore
// @ts-nocheck
"use client";

import { Tabs } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ProfileTabsRootProps {
  defaultValue?: string;
  className?: string;
  children: ReactNode;
}

export const ProfileTabsRoot = ({ defaultValue = "cards", className, children }: ProfileTabsRootProps) => {
  return (
    <Tabs defaultValue={defaultValue} className={cn("w-full", className)}>
      {children}
    </Tabs>
  );
};