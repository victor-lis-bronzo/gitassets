import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const FooterContent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "container grid gap-8 px-4 md:px-6 lg:grid-cols-4 xl:grid-cols-5",
        className,
      )}
      {...props}
    />
  );
});
FooterContent.displayName = "FooterContent";

export { FooterContent };
