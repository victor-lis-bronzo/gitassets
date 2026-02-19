import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { HTMLAttributes, forwardRef } from "react";

export const PricingFeature = forwardRef<HTMLLIElement, HTMLAttributes<HTMLLIElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <li
        ref={ref}
        className={cn("flex items-center gap-2", className)}
        {...props}
      >
        <Check className="h-4 w-4 text-emerald-500" />
        {children}
      </li>
    );
  },
);
PricingFeature.displayName = "PricingFeature";
