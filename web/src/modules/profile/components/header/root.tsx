"use client";
import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export const ProfileHeaderRoot = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start mb-10 border-b border-border pb-8",
          className
        )}
        {...props}
      />
    );
  }
);
ProfileHeaderRoot.displayName = "ProfileHeader.Root";