import { TabsContent } from "@/components/ui/tabs";
import { ReactNode } from "react";

export default function TabsContentComponent({ value, children }: { value: string; children: ReactNode }) {
  return (
    // @ts-ignore
    <TabsContent value={value}>
      {children}
    </TabsContent>
  );
}