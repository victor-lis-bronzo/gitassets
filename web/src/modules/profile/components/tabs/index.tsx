// @ts-ignore
// @ts-nocheck
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ProfileTabsRootProps {
  defaultValue?: string;
  className?: string;
  children: ReactNode;
}

const ProfileTabsRoot = ({
  defaultValue = "cards",
  className,
  children,
}: ProfileTabsRootProps) => {
  return (
    <Tabs defaultValue={defaultValue} className={cn("w-full", className)}>
      {children}
    </Tabs>
  );
};

const ProfileTabsList = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => {
  return (
    <div className="w-full overflow-x-auto pb-2 mb-6">
      <TabsList className={cn("bg-transparent p-0 gap-6 h-auto", className)}>
        {children}
      </TabsList>
    </div>
  );
};

const ProfileTabsTrigger = ({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) => {
  return (
    <TabsTrigger
      value={value}
      className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-0 py-2 font-medium text-muted-foreground hover:text-foreground transition-all"
    >
      {children}
    </TabsTrigger>
  );
};

const ProfileTabsContent = ({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) => {
  return (
    <TabsContent
      value={value}
      className="mt-0 focus-visible:outline-none focus-visible:ring-0"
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
