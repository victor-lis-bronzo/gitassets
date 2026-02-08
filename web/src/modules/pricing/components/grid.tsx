import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const PricingGrid = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "container px-4 md:px-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto",
          className,
        )}
        {...props}
      />
    );
  },
);
PricingGrid.displayName = "PricingGrid";

export { PricingGrid };
