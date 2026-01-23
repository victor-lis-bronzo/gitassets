import { TabsContent } from "@/components/ui/tabs";
import { TabsListValue } from "../_types/list";

export type SmartContentProps = {
  tabs: readonly TabsListValue<any>[];
}

export function SmartContent({ tabs }: SmartContentProps) {
  return (
    <>
      {tabs.map((tab) => {
        return (
          // @ts-ignore
          <TabsContent key={tab.value} value={tab.value}>
            {tab?.component && (typeof tab.component === "function" ? tab.component() : tab.component)}
          </TabsContent>
        );
      })}
    </>
  );
}