"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { UpsertCategorySchema, UpsertCategoryType } from "../../_types/form";
import upsertCategoryAction from "../../_actions/upsert-category";
import { CardTemplateCategoryType } from "@gitassets/packages";

interface UpsertCategoryFormProps {
  initialData: CardTemplateCategoryType | null;
}

export function UpsertCategoryForm({ initialData }: UpsertCategoryFormProps) {
  const router = useRouter();

  const form = useForm<UpsertCategoryType>({
    resolver: zodResolver(UpsertCategorySchema),
    defaultValues: {
      id: initialData?.id || undefined,
      name: initialData?.name || "",
    },
  });

  const isEditing = !!initialData;

  async function onSubmit(data: UpsertCategoryType) {
    try {
      const result = await upsertCategoryAction(data);

      if (result.success) {
        toast.success(result.message || "Categoria salva com sucesso!");
        router.push("/admin/categories");
      } else {
        if (result.error) {
          toast.error(result.error);
        }
        if (result.errors) {
          Object.entries(result.errors).forEach(([key, messages]) => {
            form.setError(key as any, { message: messages[0] });
          });
        }
      }
    } catch (error) {
      toast.error("Erro inesperado. Tente novamente.");
      console.error(error);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome da Categoria</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Backend" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          {form.formState.isSubmitting
            ? isEditing
              ? "Salvando Categoria..."
              : "Criando Categoria..."
            : isEditing
            ? "Atualizar Categoria"
            : "Criar Categoria"}
        </Button>
      </form>
    </Form>
  );
}
