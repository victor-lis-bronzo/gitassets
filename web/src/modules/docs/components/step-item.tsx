import React from "react";
import { cn } from "@/lib/utils";
import { IconProps } from "@phosphor-icons/react";

interface DocsStepItemProps {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType<IconProps>;
  color: string;
  isActive: boolean;
  index: number;
}

export function DocsStepItem({
  title,
  description,
  icon: Icon,
  color,
  isActive,
}: DocsStepItemProps) {
  return (
    <div
      className={cn(
        "step-item flex flex-col gap-6 transition-opacity duration-500 p-6 rounded-2xl border border-transparent",
        isActive
          ? "opacity-100 bg-muted/5 border-white/5"
          : "opacity-30 hover:opacity-60",
      )}
    >
      <div
        className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center text-2xl",
          color,
        )}
      >
        <Icon weight="fill" />
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-3">{title}</h3>
        <p className="text-muted-foreground text-lg leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
