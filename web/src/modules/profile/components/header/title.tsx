"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export const ProfileTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => {
  return (
    <h1
      ref={ref}
      className={cn(
        "text-2xl md:text-3xl font-bold text-foreground truncate",
        className,
      )}
      {...props}
    />
  );
});

ProfileTitle.displayName = "ProfileHeader.Title";
