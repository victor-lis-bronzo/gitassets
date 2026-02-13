// @ts-nocheck

"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ProfileTabsRootProps {
  defaultValue?: string;
  className?: string;
  children: ReactNode;
}

const ProfileTabsRoot = ({ defaultValue = "cards", className, children }: ProfileTabsRootProps) => {
  return (
    <Tabs defaultValue={defaultValue} className={cn("w-full flex flex-col", className)}>
      {children}
    </Tabs>
  );
};

const ProfileTabsList = ({ className, children }: { className?: string; children: ReactNode }) => {
  return (
    <div className="flex items-center mb-8">
      <TabsList className={cn(
        "h-11 items-center justify-start rounded-lg bg-muted p-1 text-muted-foreground w-auto",
        className
      )}>
        {children}
      </TabsList>
    </div>
  );
};

const ProfileTabsTrigger = ({ value, children }: { value: string; children: ReactNode }) => {
  return (
    <TabsTrigger
      value={value}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm hover:text-foreground"
      )}
    >
      {children}
    </TabsTrigger>
  );
};

const ProfileTabsContent = ({ value, children }: { value: string; children: ReactNode }) => {
  return (
    <TabsContent
      value={value}
      className="mt-0 focus-visible:outline-none focus-visible:ring-0 animate-in fade-in-50 duration-300"
    >
      {children}
    </TabsContent>
  );
};

export const ProfileTabs = {
  Root: ProfileTabsRoot,
  List: ProfileTabsList,
  Trigger: ProfileTabsTrigger,
  Content: ProfileTabsContent,
};