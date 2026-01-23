import { TabsRootProps } from "./tabs-root";

export type TabsListValue = {
  value: string;
  label: string;
}

export type TabsListProps = {
  tabs: TabsListValue[];
} & TabsRootProps;