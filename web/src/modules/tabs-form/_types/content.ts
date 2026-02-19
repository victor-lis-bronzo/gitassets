import { TabsListValue } from "./list";

export type TabsContentProps<T extends string> = {
  tabs: (TabsListValue<T> & { children: React.ReactNode })[];
};
