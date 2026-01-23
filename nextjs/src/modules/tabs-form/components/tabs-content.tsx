import { TabsContent } from "@/components/ui/tabs";
import { TabsContentProps } from "../_types/tabs-content";

export default function TabsContentComponent({ tabs }: TabsContentProps) {
  return (
    // @ts-ignore
    <TabsContent>
      {tabs.map((tab) => {
        return (
          <>
            {/* @ts-ignore */}
            <TabsContent key={tab.value} value={tab.value}>
              {tab.children}
            </TabsContent>
          </>
        )
      })}
    </TabsContent>
  );
}