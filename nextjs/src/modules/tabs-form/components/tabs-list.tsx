import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TabsListProps } from "../_types/tabs-list";

export default function TabsListComponent({
  tabs,
}: TabsListProps) {
  return (
    // @ts-ignore
    <TabsList>
      {tabs.map((tab) => {
        return (
          <>
            {/* @ts-ignore */}
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          </>
        )
      })}
    </TabsList >
  );
}