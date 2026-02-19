"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export const ProfileMeta = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-center md:justify-start gap-3 flex-wrap pt-2",
          className,
        )}
        {...props}
      />
    );
  },
);

ProfileMeta.displayName = "ProfileHeader.Meta";
