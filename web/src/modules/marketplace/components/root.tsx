import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const MarketplaceRoot = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <section
      ref={ref}
      className={cn("w-full py-12 md:py-24 lg:py-32 bg-background", className)}
      {...props}
    />
  );
});
MarketplaceRoot.displayName = "MarketplaceRoot";

export { MarketplaceRoot };
