import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const MarketplaceRoot = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <section
      ref={ref}
      className={cn("w-full py-3 md:py-6 lg:py-12 bg-background", className)}
      {...props}
    />
  );
});
MarketplaceRoot.displayName = "MarketplaceRoot";

export { MarketplaceRoot };
