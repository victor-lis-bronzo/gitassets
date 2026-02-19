import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const FooterRoot = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <footer
        ref={ref}
        className={cn(
          "w-full border-t bg-background pt-6 md:pt-8 lg:pt-10",
          className,
        )}
        {...props}
      >
        {children}
      </footer>
    );
  },
);
FooterRoot.displayName = "FooterRoot";

export { FooterRoot };
