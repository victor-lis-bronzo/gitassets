"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { UpsertTemplateSchema, UpsertTemplateType } from "../../_types/form";
import upsertTemplateAction from "../../_actions/upsert-template";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CardTemplateCategoryType, CardTemplateType } from "@gitcards/packages";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface UpsertTemplateFormProps {
  categories: CardTemplateCategoryType[];
  initialData: CardTemplateType | null;
}

export function UpsertTemplateForm({ categories, initialData }: UpsertTemplateFormProps) {
  const router = useRouter();

  const form = useForm<UpsertTemplateType>({
    resolver: zodResolver(UpsertTemplateSchema),
    defaultValues: {
      id: initialData?.id || undefined,
      name: initialData?.name || "",
      description: initialData?.description || "",
      visibility: initialData?.visibility || "PRIVATE",
      svgContent: initialData?.svgContent || "",
      creditCost: initialData?.creditCost || 0,
      categoryId: initialData?.categoryId || undefined,
      fieldsJson: initialData?.fields ? JSON.stringify(initialData.fields, null, 2) : "",
    },
  });

  const isEditing = !!initialData;

  async function onSubmit(data: UpsertTemplateType) {
    try {
      const result = await upsertTemplateAction(data);

      if (result.success) {
        toast.success(result.message || "Template salvo com sucesso!");
        form.reset(
          isEditing ? form.getValues() : {
            name: "",
            description: "",
            visibility: "PRIVATE",
            svgContent: "",
            creditCost: 0,
            categoryId: undefined,
            fieldsJson: "",
          }
        );
        router.push("/admin/templates");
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
        {/* Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome do Template</FormLabel>
              <FormControl>
                <Input placeholder="Meu Template Incrível" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Description */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descrição</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Uma breve descrição do template"
                  {...field}
                  value={field.value ?? ""} // Handle null/undefined
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Visibility */}
        <FormField
          control={form.control}
          name="visibility"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Visibilidade</FormLabel>
              <FormControl>
                <ToggleGroup
                  type="single"
                  value={field.value}
                  onValueChange={field.onChange}
                  className="w-full justify-start"
                >
                  <ToggleGroupItem value="PRIVATE">Privado</ToggleGroupItem>
                  <ToggleGroupItem value="PUBLIC">Público</ToggleGroupItem>
                </ToggleGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* SVG Content */}
        <FormField
          control={form.control}
          name="svgContent"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Conteúdo SVG</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="<svg>...</svg>"
                  className="min-h-[150px] font-mono"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Credit Cost */}
        <FormField
          control={form.control}
          name="creditCost"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Custo em Créditos</FormLabel>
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

        {/* Category */}
        <FormField
          control={form.control}
          name="categoryId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Categoria</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value ?? ""}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma categoria (opcional)" />
                  </SelectTrigger>
                </FormControl>
                {/* @ts-ignore */}
                <SelectContent>
                  {categories.map((category) => (
                    // @ts-ignore
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                  {/* @ts-ignore */}
                  {/* <SelectItem value="">(Nenhuma categoria)</SelectItem> */}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Fields (JSON String) */}
        <FormField
          control={form.control}
          name="fieldsJson"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fields (JSON)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder='Ex: {"title": "Título Padrão", "color": "#FFFFFF"}'
                  className="min-h-[100px] font-mono"
                  {...field}
                  value={(field.value as string) ?? ""}
                />
              </FormControl>
              <FormMessage />
              <p className="text-sm text-muted-foreground">
                Forneça os campos dinâmicos do SVG em formato JSON.
              </p>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          {form.formState.isSubmitting
            ? isEditing
              ? "Salvando Template..."
              : "Criando Template..."
            : isEditing
            ? "Atualizar Template"
            : "Criar Template"}
        </Button>
      </form>
    </Form>
  );
}
