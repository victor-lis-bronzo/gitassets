import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TabsListValue } from "../_types/list";

export default function TabsListComponent({ tabs }: { tabs: TabsListValue[] }) {
  return (
    // @ts-ignore
    <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${tabs.length}, 1fr)` }}>
      {tabs.map((tab) => (
        // @ts-ignore
        <TabsTrigger key={tab.value} value={tab.value}>
          {tab.label}
        </TabsTrigger>
      ))}
    </TabsList>
  );
}