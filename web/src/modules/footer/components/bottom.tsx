import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const FooterBottom = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "container mt-12 flex flex-col items-center justify-between gap-4 border-t px-4 py-6 text-center text-sm text-muted-foreground md:px-6 md:flex-row md:text-left",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);
FooterBottom.displayName = "FooterBottom";

export { FooterBottom };
