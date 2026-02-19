"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface ProfileAvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  alt?: string | null;
  fallback?: string;
}

export const ProfileAvatar = forwardRef<HTMLDivElement, ProfileAvatarProps>(
  ({ className, src, alt, fallback, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("relative group shrink-0", className)}
        {...props}
      >
        {/* @ts-ignore */}
        <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-card shadow-xl">
          {/* @ts-ignore */}
          <AvatarImage src={src || ""} alt={alt || "User"} />
          {/* @ts-ignore */}
          <AvatarFallback className="text-xl md:text-2xl font-bold bg-muted text-muted-foreground">
            {fallback || "US"}
          </AvatarFallback>
        </Avatar>
      </div>
    );
  },
);

ProfileAvatar.displayName = "ProfileHeader.Avatar";
