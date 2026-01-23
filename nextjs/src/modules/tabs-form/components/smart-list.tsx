import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TabsListValue } from "../_types/list";

interface SmartListProps {
  tabs: readonly TabsListValue<any>[];
}

export function SmartList({ tabs }: SmartListProps) {
  const visibleTabs = tabs.filter((tab) => {
    if (tab.isVisible === undefined) return true;
    if (typeof tab.isVisible === "function") return tab.isVisible();
    return tab.isVisible;
  });

  return (
    // @ts-ignore
    <TabsList
      className="grid w-full"
      style={{ gridTemplateColumns: `repeat(${visibleTabs.length}, 1fr)` }}
    >
      {visibleTabs.map((tab) => (
        // @ts-ignore
        <TabsTrigger key={tab.value} value={tab.value}>
          {tab.label}
        </TabsTrigger>
      ))}
    </TabsList>
  );
}