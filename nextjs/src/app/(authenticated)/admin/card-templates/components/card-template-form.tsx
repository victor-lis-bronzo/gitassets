"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CreateCardTemplateSchema,
  CreateCardTemplateType,
} from "@schemas/card-template";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { use, useEffect, useRef } from "react";

interface CardTemplateFormProps {
  onSubmit: (data: CreateCardTemplateType) => void;
  defaultValues?: Partial<CreateCardTemplateType>;
  isLoading?: boolean;
}

export function CardTemplateForm({
  onSubmit,
  defaultValues,
  isLoading,
}: CardTemplateFormProps) {
  const form = useForm<CreateCardTemplateType>({
    resolver: zodResolver(
      CreateCardTemplateSchema.extend({
        fields: z.string().refine(
          (val) => {
            if (!val) return true;
            try {
              JSON.parse(val);
              return true;
            } catch {
              return false;
            }
          },
          {
            message: "Invalid JSON format",
          }
        ),
      }) as any
    ),
    defaultValues: defaultValues
      ? {
          ...defaultValues,
          fields:
            typeof defaultValues.fields === "object"
              ? JSON.stringify(defaultValues.fields, null, 2)
              : defaultValues.fields,
        }
      : {
          name: "",
          visibility: "PRIVATE",
          svgContent: "",
          creditCost: 0,
          fields: "",
        },
  });

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const subscription = form.watch((value, { name, type }) => {
      if (name === "svgContent" && ref.current) {
        ref.current.innerHTML = value.svgContent || "";
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  const handleSubmit = (data: CreateCardTemplateType) => {
    let fields = data.fields;
    if (typeof fields === "string" && fields) {
      try {
        fields = JSON.parse(fields);
      } catch {
        // Should not happen due to validation
        fields = {};
      }
    }
    onSubmit({ ...data, fields });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="My Awesome Card" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="visibility"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Visibility</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select visibility" />
                  </SelectTrigger>
                </FormControl>
                {/* @ts-ignore */}
                <SelectContent>
                  {/* @ts-ignore */}
                  <SelectItem value="PUBLIC">Public</SelectItem>
                  {/* @ts-ignore */}
                  <SelectItem value=  "PRIVATE">Private</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="creditCost"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Credit Cost</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(e) =>
                    field.onChange(parseInt(e.target.value, 10) || 0)
                  }
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="svgContent"
          render={({ field }) => (
            <FormItem>
              <FormLabel>SVG Content</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="<svg>...</svg>"
                  {...field}
                  className="min-h-37.5"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div
          ref={ref}
          dangerouslySetInnerHTML={{ __html: form.getValues("svgContent") }}
          className="border p-4 w-full rounded-md flex items-center justify-center overflow-auto"
        ></div>
        <FormField
          control={form.control}
          name="fields"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fields (JSON)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder='[{"key": "name", "label": "Name", "type": "text"}]'
                  {...field}
                  className="min-h-[150px]"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : "Save"}
        </Button>
      </form>
    </Form>
  );
}
