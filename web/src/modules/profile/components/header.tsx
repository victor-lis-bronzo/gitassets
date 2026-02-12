// src/modules/profile/components/header.tsx
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

// --- Components ---

// 1. Root: O container principal do Header
const ProfileHeaderRoot = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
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

// 2. Avatar: Gerencia a imagem e o fallback
interface ProfileAvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  alt?: string | null;
  fallback?: string;
}

const ProfileAvatar = forwardRef<HTMLDivElement, ProfileAvatarProps>(
  ({ className, src, alt, fallback, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("relative group shrink-0", className)} {...props}>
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
  }
);
ProfileAvatar.displayName = "ProfileHeader.Avatar";

// 3. Content: Agrupador de texto (Nome, Email, etc)
const ProfileContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("text-center md:text-left flex-1 space-y-2 min-w-0", className)}
        {...props}
      />
    );
  }
);
ProfileContent.displayName = "ProfileHeader.Content";

// 4. Title: O nome do usuário
const ProfileTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => {
    return (
      <h1
        ref={ref}
        className={cn("text-2xl md:text-3xl font-bold text-foreground truncate", className)}
        {...props}
      />
    );
  }
);
ProfileTitle.displayName = "ProfileHeader.Title";

// 5. Description: Email ou Bio
const ProfileDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn("text-muted-foreground text-sm md:text-base", className)}
        {...props}
      />
    );
  }
);
ProfileDescription.displayName = "ProfileHeader.Description";

// 6. Meta: Container para Badges (Data, Plano, etc)
const ProfileMeta = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex items-center justify-center md:justify-start gap-3 flex-wrap pt-2", className)}
        {...props}
      />
    );
  }
);
ProfileMeta.displayName = "ProfileHeader.Meta";

// 7. Actions: Onde você injeta os botões (Editar, Compartilhar)
const ProfileActions = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-3 shrink-0", className)}
        {...props}
      />
    );
  }
);
ProfileActions.displayName = "ProfileHeader.Actions";

// Exportando tudo junto
export const ProfileHeader = {
  Root: ProfileHeaderRoot,
  Avatar: ProfileAvatar,
  Content: ProfileContent,
  Title: ProfileTitle,
  Description: ProfileDescription,
  Meta: ProfileMeta,
  Actions: ProfileActions,
};