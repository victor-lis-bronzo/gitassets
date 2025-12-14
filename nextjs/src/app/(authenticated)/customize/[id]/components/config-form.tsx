"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { formatCardNames } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

type ConfigFormProps = {
  fields: {
    key: string;
    value: any;
  }[];
};

export function ConfigForm({ fields }: ConfigFormProps) {
  const schemaShape = fields.reduce((acc, field) => {
    acc[field.key] = z.string();
    return acc;
  }, {} as Record<string, any>);

  const formSchema = z.object(schemaShape);

  const defaultValues = fields.reduce((acc, field) => {
    acc[field.key] = field.value || "";
    return acc;
  }, {} as Record<string, any>);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {fields.map((item) => (
          <FormField
            key={item.key}
            control={form.control}
            name={item.key}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">
                  {formatCardNames({ name: item.key })}
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder={item.key}
                    {...field}
                    value={field.value as string}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
      </form>
    </Form>
  );
}
