import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { HTMLAttributes, forwardRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

interface PricingCardProps extends React.ComponentProps<typeof Card> {
  featured?: boolean;
}

const PricingCard = forwardRef<HTMLDivElement, PricingCardProps>(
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

const PricingCardHeader = CardHeader;

const PricingCardTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => {
  return (
    <h3
      ref={ref}
      className={cn("text-xl font-bold text-foreground", className)}
      {...props}
    />
  );
});
PricingCardTitle.displayName = "PricingCardTitle";

const PricingCardPrice = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & { value: string | number; interval?: string }
>(({ className, value, interval = "único", ...props }, ref) => {
  return (
    <div ref={ref} className={cn("mt-4 mb-6", className)} {...props}>
      <span className="text-4xl font-bold">{value}</span>
      {interval && (
        <span className="text-muted-foreground ml-2">/ {interval}</span>
      )}
    </div>
  );
});
PricingCardPrice.displayName = "PricingCardPrice";

const PricingCardContent = CardContent;

const PricingCardFeatures = forwardRef<
  HTMLUListElement,
  HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => {
  return (
    <ul
      ref={ref}
      className={cn("grid gap-3 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
});
PricingCardFeatures.displayName = "PricingCardFeatures";

const PricingFeature = forwardRef<HTMLLIElement, HTMLAttributes<HTMLLIElement>>(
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

const PricingCardFooter = CardFooter;

const PricingCardAction = forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button> & { featured?: boolean }
>(({ className, featured, variant, ...props }, ref) => {
  return (
    <Button
      ref={ref}
      variant={variant || (featured ? "default" : "outline")}
      className={cn(
        "w-full",
        featured && "bg-emerald-600 hover:bg-emerald-700 text-white", // Botão verde se for destaque
        className,
      )}
      {...props}
    />
  );
});
PricingCardAction.displayName = "PricingCardAction";

export {
  PricingCard,
  PricingCardHeader,
  PricingCardTitle,
  PricingCardPrice,
  PricingCardContent,
  PricingCardFeatures,
  PricingFeature,
  PricingCardFooter,
  PricingCardAction,
};
