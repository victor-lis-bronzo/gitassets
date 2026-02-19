import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const MarketplaceGrid = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "container px-4 md:px-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        className,
      )}
      {...props}
    />
  );
});
MarketplaceGrid.displayName = "MarketplaceGrid";

export { MarketplaceGrid };
