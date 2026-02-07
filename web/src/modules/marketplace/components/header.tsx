import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const MarketplaceHeader = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "container px-4 md:px-6 mb-8 flex flex-col gap-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
});
MarketplaceHeader.displayName = "MarketplaceHeader";

const MarketplaceTitle = forwardRef<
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
MarketplaceTitle.displayName = "MarketplaceTitle";

const MarketplaceDescription = forwardRef<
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
MarketplaceDescription.displayName = "MarketplaceDescription";

export { MarketplaceHeader, MarketplaceTitle, MarketplaceDescription };
