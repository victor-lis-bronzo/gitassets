import { cn } from "@/lib/utils";
import { forwardRef } from "react";
import { Card } from "@/components/ui/card";

interface PricingCardProps extends React.ComponentProps<typeof Card> {
  featured?: boolean;
}

export const PricingCard = forwardRef<HTMLDivElement, PricingCardProps>(
  ({ className, featured, children, ...props }, ref) => {
    return (
      <Card
        ref={ref}
        className={cn(
          "relative flex flex-col transition-all duration-200",
          featured
            ? "border-emerald-500 shadow-lg scale-105 z-10 dark:border-emerald-400"
            : "hover:border-primary/50 hover:shadow-md",
          className,
        )}
        {...props}
      >
        {featured && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full uppercase tracking-wide">
            Mais Popular
          </div>
        )}
        {children}
      </Card>
    );
  },
);
PricingCard.displayName = "PricingCard";
