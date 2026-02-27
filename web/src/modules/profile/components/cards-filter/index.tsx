"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserCardCategoryType } from "@gitassets/packages";
import { FolderIcon } from "@phosphor-icons/react/dist/ssr";

interface CardsFilterProps {
  categories: UserCardCategoryType[];
}

export function ProfileCardsFilter({ categories }: CardsFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "all";

  function onCategoryChange(value: string) {
    const params = new URLSearchParams(searchParams);

    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    router.push(`?${params.toString()}`);
  }

  return (
    <div className="mb-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">
          Filtrar por:
        </span>
        <Select value={currentCategory} onValueChange={onCategoryChange}>
          {/* @ts-ignore */}
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Selecione uma pasta" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as pastas</SelectItem>
            <SelectItem value="none">Sem pasta</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                <FolderIcon size={16} /> {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
