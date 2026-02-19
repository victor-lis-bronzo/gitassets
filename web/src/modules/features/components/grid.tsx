import { cn } from "@/lib/utils";
import { FeaturesBaseProps } from "../_types/features";

export function Grid({ children, className }: FeaturesBaseProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
