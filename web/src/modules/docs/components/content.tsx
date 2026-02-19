import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface DocsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const DocsContent = forwardRef<HTMLDivElement, DocsContentProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative flex flex-col md:flex-row gap-8 md:gap-20",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

DocsContent.displayName = "DocsContent";
