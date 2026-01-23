import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TabsListValue } from "../_types/list";
import { useMemo } from "react";

export default function TabsListComponent<T extends string>({ tabs }: { tabs: readonly TabsListValue<T>[] }) {
  const visibleTabs = useMemo(() => {
    return tabs.filter((tab) => {
      if (tab.isVisible === undefined) return true;
      if (typeof tab.isVisible === 'function') return tab.isVisible();
      return tab.isVisible;
    });
  }, [tabs]);

  return (
    // @ts-ignore
    <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${visibleTabs.length}, 1fr)` }}>
      {visibleTabs.map((tab) => (
        // @ts-ignore
        <TabsTrigger key={tab.value} value={tab.value}>
          {typeof tab.component === 'function' ? (tab.component as () => React.ReactNode)() : tab.component ? tab.component as React.ReactNode : tab.label}
        </TabsTrigger>
      ))}
    </TabsList>
  );
}