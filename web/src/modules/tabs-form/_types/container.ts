import { TabsRootProps } from "./root";

export type ContainerProps = TabsRootProps & {
  defaultValue: string;
  className?: string;
  children: React.ReactNode;
};
