"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";
import { CalendarIcon, CheckCircleIcon, PencilSimpleIcon } from "@phosphor-icons/react";
import { UserType } from '@gitcards/packages'

interface ProfileHeaderProps extends HTMLAttributes<HTMLDivElement> {
  user: Omit<UserType, "password">;
}

const ProfileHeader = forwardRef<HTMLDivElement, ProfileHeaderProps>(
  ({ className, user, ...props }, ref) => {
    console.log("User data in ProfileHeader:", user);
    const formattedDate = new Date(user.createdAt)

    const initials =
      user.name
        ?.split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "US";

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col md:flex-row gap-8 items-center md:items-start mb-16 border-b border-border pb-12",
          className,
        )}
        {...props}
      >
        <div className="relative group">
          {/* @ts-ignore */}
          <Avatar className="w-32 h-32 border-4 border-card shadow-2xl">
            {/* @ts-ignore */}
            <AvatarImage src={user.image || ""} alt={user.name || "User"} />
            {/* @ts-ignore */}
            <AvatarFallback className="text-2xl font-bold bg-muted text-muted-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>

          {user.isVerified && (
            <div
              className="absolute bottom-0 right-0 bg-primary text-primary-foreground p-1.5 rounded-full border-4 border-background"
              title="Verificado"
            >
              <CheckCircleIcon size={20} weight="fill" />
            </div>
          )}
        </div>

        <div className="text-center md:text-left flex-1 space-y-3">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {user.name || "Usuário sem nome"}
            </h1>
            <p className="text-muted-foreground">{user.email}</p>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3 flex-wrap">
            <Badge
              variant="secondary"
              className="px-3 py-1 gap-1.5 font-normal"
            >
              <CalendarIcon size={14} />
              Membro desde {formattedDate.toLocaleDateString("pt-BR", { month: "short", year: "numeric" })}
            </Badge>
          </div>
        </div>

        {/* Actions Section */}
        <div className="flex gap-3 items-center self-center">
          <Button variant="outline" className="gap-2">
            <PencilSimpleIcon size={16} />
            Editar Perfil
          </Button>
        </div>
      </div>
    );
  },
);

ProfileHeader.displayName = "ProfileHeader";

export { ProfileHeader };
