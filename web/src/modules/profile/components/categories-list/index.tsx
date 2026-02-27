"use client";

import { useState, useTransition } from "react";
import { UserCardCategoryType } from "@gitassets/packages";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CopyIcon,
  TrashIcon,
  PencilIcon,
  PlusIcon,
  FolderIcon,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import { createCategoryAction } from "@/app/(authenticated)/profile/actions/user-card-category/create";
import { deleteCategoryAction } from "@/app/(authenticated)/profile/actions/user-card-category/delete";
import { updateCategoryAction } from "@/app/(authenticated)/profile/actions/user-card-category/update";

interface CategoriesListProps {
  categories: UserCardCategoryType[];
}

export function ProfileCategoriesList({ categories }: CategoriesListProps) {
  const [isPending, startTransition] = useTransition();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  async function handleCreate(formData: FormData) {
    startTransition(async () => {
      try {
        await createCategoryAction(formData);
        toast.success("Categoria criada com sucesso!");
        setIsCreating(false);
      } catch (error: any) {
        toast.error(error.message || "Erro ao criar categoria");
      }
    });
  }

  async function handleUpdate(id: string, formData: FormData) {
    startTransition(async () => {
      try {
        await updateCategoryAction(id, formData);
        toast.success("Categoria atualizada com sucesso!");
        setEditingId(null);
      } catch (error: any) {
        toast.error(error.message || "Erro ao atualizar categoria");
      }
    });
  }

  async function handleDelete(id: string) {
    if (!confirm("Tem certeza que deseja excluir esta categoria?")) return;

    startTransition(async () => {
      try {
        await deleteCategoryAction(id);
        toast.success("Categoria excluída com sucesso!");
      } catch (error: unknown) {
        toast.error("Erro ao excluir categoria");
      }
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center bg-card p-4 rounded-lg border">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <FolderIcon className="w-5 h-5" />
            Minhas Categorias
          </h3>
          <p className="text-sm text-muted-foreground">
            Organize seus cards em pastas ou projetos.
          </p>
        </div>
        <Button
          onClick={() => setIsCreating(true)}
          disabled={isCreating || isPending}
          className="gap-2"
        >
          <PlusIcon size={16} /> Nova Categoria
        </Button>
      </div>

      {isCreating && (
        <form
          action={handleCreate}
          className="flex gap-2 items-center bg-muted/50 p-3 rounded-md border border-dashed"
        >
          <Input
            name="name"
            placeholder="Nome da categoria..."
            autoFocus
            disabled={isPending}
            required
            maxLength={80}
            className="bg-background"
          />
          <Button type="submit" disabled={isPending} size="sm">
            Salvar
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setIsCreating(false)}
            disabled={isPending}
          >
            Cancelar
          </Button>
        </form>
      )}

      {categories.length === 0 && !isCreating ? (
        <div className="text-center p-8 border border-dashed rounded-lg text-muted-foreground">
          <FolderIcon
            size={48}
            className="mx-auto mb-4 opacity-20"
            weight="duotone"
          />
          <p>Nenhuma categoria encontrada.</p>
        </div>
      ) : (
        <div className="grid gap-2">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center justify-between p-3 border rounded-md bg-card hover:bg-accent/50 transition-colors"
            >
              {editingId === category.id ? (
                <form
                  action={(formData) => handleUpdate(category.id, formData)}
                  className="flex-1 flex gap-2 items-center mr-4"
                >
                  <Input
                    name="name"
                    defaultValue={category.name}
                    autoFocus
                    disabled={isPending}
                    required
                    maxLength={80}
                    className="h-8 bg-background"
                  />
                  <Button
                    type="submit"
                    disabled={isPending}
                    size="sm"
                    className="h-8"
                  >
                    Ok
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-8"
                    onClick={() => setEditingId(null)}
                    disabled={isPending}
                  >
                    X
                  </Button>
                </form>
              ) : (
                <div className="flex-1 flex items-center gap-3">
                  <FolderIcon
                    className="text-muted-foreground"
                    weight="duotone"
                  />
                  <span className="font-medium text-sm">{category.name}</span>
                </div>
              )}

              {editingId !== category.id && (
                <div className="flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    disabled={isPending}
                    onClick={() => setEditingId(category.id)}
                    title="Editar"
                  >
                    <PencilIcon size={14} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                    disabled={isPending}
                    onClick={() => handleDelete(category.id)}
                    title="Excluir"
                  >
                    <TrashIcon size={14} />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
