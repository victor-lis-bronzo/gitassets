import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const FooterColumn = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-2", className)}
        {...props}
      />
    );
  },
);
FooterColumn.displayName = "FooterColumn";

const FooterTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => {
  return (
    <h3
      ref={ref}
      className={cn(
        "text-sm font-semibold tracking-wide text-foreground",
        className,
      )}
      {...props}
    />
  );
});
FooterTitle.displayName = "FooterTitle";

export { FooterColumn, FooterTitle };
