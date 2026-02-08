import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const PricingRoot = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          "w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-background",
          className,
        )}
        {...props}
      >
        {children}
      </section>
    );
  },
);
PricingRoot.displayName = "PricingRoot";

export { PricingRoot };
