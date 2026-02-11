"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export const ProfileContent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "text-center md:text-left flex-1 space-y-2 min-w-0",
        className,
      )}
      {...props}
    />
  );
});

ProfileContent.displayName = "ProfileHeader.Content";
