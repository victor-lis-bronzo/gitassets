import { TabsListValue } from "./list";

export type TabsFactory<T extends string> = readonly TabsListValue<T>[];