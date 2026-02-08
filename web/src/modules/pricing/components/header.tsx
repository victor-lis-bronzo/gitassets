import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const PricingHeader = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "container px-4 md:px-6 mb-12 flex flex-col items-center text-center gap-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
});
PricingHeader.displayName = "PricingHeader";

const PricingTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => {
  return (
    <h2
      ref={ref}
      className={cn(
        "text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl",
        className,
      )}
      {...props}
    />
  );
});
PricingTitle.displayName = "PricingTitle";

const PricingDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn(
        "max-w-[700px] text-muted-foreground md:text-xl",
        className,
      )}
      {...props}
    />
  );
});
PricingDescription.displayName = "PricingDescription";

export { PricingHeader, PricingTitle, PricingDescription };
