import { ReactNode } from "react";

export type TabsListValue<T extends string = string> = {
  readonly value: T;
  readonly label: string;
  readonly description?: string;
  readonly component: (() => ReactNode) | ReactNode;
  readonly isVisible?: boolean | (() => boolean);
};
