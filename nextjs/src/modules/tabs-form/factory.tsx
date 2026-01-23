import React from "react";
import Container from "./components/container";
import { Root } from "./components/root";

import { TabsFactory } from "./_types/tabs-factory";
import { SmartList } from "./components/smart-list";
import { cn } from "@/lib/utils";
import { SmartContent, SmartContentProps } from "./components/smart-content";

import { Header } from "./components/header";
import { Footer } from "./components/footer";

export function createTabsForm<T extends string>(tabsConfig: TabsFactory<T>) {
  const TypedContainer = ({ children, defaultValue, className }: { children: React.ReactNode; defaultValue: T; className?: string }) => (
    <Container defaultValue={defaultValue} className={cn("bg-primary-foreground", className)}>
      {children}
    </Container>
  );

  const TypedList = () => (
    <SmartList tabs={tabsConfig} />
  );

  const TypedContent = () => (
    <SmartContent tabs={tabsConfig} />
  );

  return {
    Root: Root,
    Container: TypedContainer,
    List: TypedList,
    Content: TypedContent,
    Header: Header,
    Footer: Footer,
  };
}