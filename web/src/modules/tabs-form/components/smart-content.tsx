import { TabsContent } from "@/components/ui/tabs";
import { TabsListValue } from "../_types/list";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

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
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-extrabold uppercase text-primary">{tab.label}</CardTitle>
                {tab.description && <CardDescription>{tab.description}</CardDescription>}
              </CardHeader>
              <CardContent className="space-y-2">
                {tab?.component && (typeof tab.component === "function" ? tab.component() : tab.component)}
              </CardContent>
            </Card>
          </TabsContent>
        );
      })}
    </>
  );
}