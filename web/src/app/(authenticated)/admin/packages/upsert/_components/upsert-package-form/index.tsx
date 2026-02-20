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
import { UpsertPackageSchema, UpsertPackageType } from "../../_types/form";
import upsertPackageAction from "../../_actions/upsert-package";
import { CreditPackageType } from "@gitassets/packages";

interface UpsertPackageFormProps {
  initialData: CreditPackageType | null;
}

export function UpsertPackageForm({ initialData }: UpsertPackageFormProps) {
  const router = useRouter();

  const form = useForm<UpsertPackageType>({
    resolver: zodResolver(UpsertPackageSchema),
    defaultValues: {
      id: initialData?.id || undefined,
      name: initialData?.name || "",
      price: initialData?.price || 0,
      credits: initialData?.credits || 0,
    },
  });

  const isEditing = !!initialData;

  async function onSubmit(data: UpsertPackageType) {
    try {
      const result = await upsertPackageAction(data);

      if (result.success) {
        toast.success(result.message || "Pacote salvo com sucesso!");
        router.push("/admin/packages");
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
              <FormLabel>Nome do Pacote</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Pacote Iniciante" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Preço (R$)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  {...field}
                  onChange={(e) => field.onChange(parseFloat(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="credits"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Quantidade de Créditos</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="0"
                  {...field}
                  onChange={(e) => field.onChange(parseInt(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          {form.formState.isSubmitting
            ? isEditing
              ? "Salvando Pacote..."
              : "Criando Pacote..."
            : isEditing
            ? "Atualizar Pacote"
            : "Criar Pacote"}
        </Button>
      </form>
    </Form>
  );
}
