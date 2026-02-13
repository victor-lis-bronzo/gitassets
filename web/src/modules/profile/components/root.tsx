"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const ProfileRoot = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          "container px-4 md:px-6 py-10 max-w-5xl mx-auto",
          className,
        )}
        {...props}
      />
    );
  },
);

ProfileRoot.displayName = "ProfileRoot";

export { ProfileRoot };
