"use client";

import { useTransition } from "react";
import { UserCardType, UserCardCategoryType } from "@gitassets/packages";
import { updateUserCardCategoryAction } from "@/app/(authenticated)/profile/actions/user-card/update-category";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { FolderOpenIcon } from "@phosphor-icons/react";

interface CardCategorySelectProps {
  card: UserCardType;
  categories: UserCardCategoryType[];
}

export function CardCategorySelect({
  card,
  categories,
}: CardCategorySelectProps) {
  const [isPending, startTransition] = useTransition();

  const handleCategoryChange = (value: string) => {
    startTransition(async () => {
      try {
        const categoryId = value === "none" ? null : value;
        await updateUserCardCategoryAction(card.id, categoryId);
        toast.success("Categoria atualizada com sucesso!");
      } catch (error) {
        toast.error("Erro ao atualizar categoria");
      }
    });
  };

  if (categories.length === 0) return null;

  return (
    <div
      className="flex items-center gap-2 w-full mt-2"
      onClick={(e) => e.stopPropagation()}
    >
      <FolderOpenIcon
        size={16}
        className="text-muted-foreground"
        weight="duotone"
      />
      <Select
        value={card.categoryId || "none"}
        onValueChange={handleCategoryChange}
        disabled={isPending}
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
