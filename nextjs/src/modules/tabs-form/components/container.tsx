import { Tabs } from "@/components/ui/tabs";
import { TabsContainerProps } from "../_types/tabs-container";
import { cn } from "@/lib/utils";

export default function Container({ children, className }: TabsContainerProps) {
  return (
    // @ts-ignore
    <Tabs defaultValue="account" className={cn("w-[400px] mx-auto", className)}>
      {children}
    </Tabs>
  );
}