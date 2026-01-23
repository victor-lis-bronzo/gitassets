import React from "react";
import Container from "./components/container";
import { Root } from "./components/root";
import TabsListComponent from "./components/tabs-list";
import TabsContentComponent from "./components/tabs-content";

import { TabsFactory } from "./_types/tabs-factory";

export function createTabsForm<T extends string>(tabsConfig: TabsFactory<T>) {
  const TypedContainer = ({ children, defaultValue, className }: { children: React.ReactNode; defaultValue: T; className?: string }) => (
    <Container defaultValue={defaultValue} className={className}>
      {children}
    </Container>
  );

  const TypedList = () => (
    <TabsListComponent tabs={tabsConfig} />
  );

  const TypedContent = ({ value, children }: { value: T; children: React.ReactNode }) => (
    <TabsContentComponent value={value}>
      {children}
    </TabsContentComponent>
  );

  return {
    Root: Root,
    Container: TypedContainer,
    List: TypedList,
    Content: () => tabsConfig.map((tab) => <TypedContent value={tab.value}>{typeof tab.component === "function" ? tab.component() : tab.component}</TypedContent>),
  };
}