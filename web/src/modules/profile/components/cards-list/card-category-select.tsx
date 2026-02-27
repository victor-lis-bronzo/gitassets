"use client";

import { useTransition, useState } from "react";
import { UserCardType, UserCardCategoryType } from "@gitassets/packages";
import { updateUserCardCategoryAction } from "@/app/(authenticated)/profile/actions/user-card/update-category";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { FolderOpenIcon, PencilSimpleIcon } from "@phosphor-icons/react";

interface CardCategorySelectProps {
  card: UserCardType;
  categories: UserCardCategoryType[];
}

export function CardCategorySelect({
  card,
  categories,
}: CardCategorySelectProps) {
  const [isPending, startTransition] = useTransition();
  const [isEditing, setIsEditing] = useState(false);

  const handleCategoryChange = (value: string) => {
    startTransition(async () => {
      try {
        const categoryId = value === "none" ? null : value;
        await updateUserCardCategoryAction(card.id, categoryId);
        toast.success("Categoria atualizada com sucesso!");
        setIsEditing(false);
      } catch (error) {
        toast.error("Erro ao atualizar categoria");
      }
    });
  };

  if (categories.length === 0) return null;

  const currentCategory = categories.find((c) => c.id === card.categoryId);

  if (!isEditing) {
    return (
      <div
        className="flex items-center justify-between w-full mt-2 group/category cursor-pointer p-1 -mx-1 rounded-md hover:bg-muted/50 transition-colors"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsEditing(true);
        }}
        title="Alterar pasta"
      >
        <div className="flex items-center gap-2">
          <FolderOpenIcon
            size={16}
            className="text-muted-foreground"
            weight="duotone"
          />
          <span className="text-xs font-medium text-muted-foreground">
            {currentCategory ? currentCategory.name : "Sem pasta"}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 opacity-0 group-hover/category:opacity-100 transition-opacity"
          disabled={isPending}
        >
          <PencilSimpleIcon size={12} />
        </Button>
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-2 w-full mt-2"
      onClick={(e) => e.stopPropagation()}
    >
      <FolderOpenIcon
        size={16}
        className="text-muted-foreground cursor-pointer"
        weight="duotone"
        onClick={() => setIsEditing(false)}
      />
      <Select
        value={card.categoryId || "none"}
        onValueChange={handleCategoryChange}
        disabled={isPending}
        defaultOpen={true}
        onOpenChange={(open) => {
          if (!open) setIsEditing(false);
        }}
      >
        {/* @ts-ignore */}
        <SelectTrigger className="h-8 text-xs border-dashed bg-transparent w-full">
          <SelectValue placeholder="Selecione uma pasta..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="none">Sem pasta</SelectItem>
          {categories.map((category) => (
            <SelectItem key={category.id} value={category.id}>
              {category.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
