export type TabsListValue<T extends string> = {
  readonly value: T;
  readonly label: string;
  readonly component?: () => React.ReactNode | React.ReactNode;
  readonly isVisible?: () => boolean | boolean;
};
