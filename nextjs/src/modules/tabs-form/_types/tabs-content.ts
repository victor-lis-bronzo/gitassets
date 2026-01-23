import { TabsListValue } from "./tabs-list";

export type TabsContentProps = {
  tabs: (TabsListValue["value"] & { children: React.ReactNode })[];
};
