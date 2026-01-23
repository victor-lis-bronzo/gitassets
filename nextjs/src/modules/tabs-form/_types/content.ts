import { TabsListValue } from "./list";

export type TabsContentProps = {
  tabs: (TabsListValue["value"] & { children: React.ReactNode })[];
};
