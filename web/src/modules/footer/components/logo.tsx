import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const FooterLogo = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-4 lg:col-span-2", className)}
        {...props}
      >
        {children}
      </div>
    );
  },
);
FooterLogo.displayName = "FooterLogo";

export { FooterLogo };
