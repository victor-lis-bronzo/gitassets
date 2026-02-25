import { Tabs } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { ContainerProps } from "../_types/container";

export default function Container({ children, className, defaultValue }: ContainerProps) {
  return (
    // @ts-ignore
    <Tabs defaultValue={defaultValue} className={cn("w-fit sm:w-100 mx-auto", className)}>
      {children}
    </Tabs>
  );
}