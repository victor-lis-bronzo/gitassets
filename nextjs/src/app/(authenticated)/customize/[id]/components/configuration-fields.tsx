// @ts-nocheck
// or
// @ts-ignore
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
import { formatCardNames } from "@/lib/utils/format-card-names";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, UseFormReturn } from "react-hook-form";
import { z } from "zod";

type ConfigFormProps = {
  fields: {
    key: string;
    value: any;
  }[];
  form: UseFormReturn<Record<string, unknown>, any, Record<string, unknown>>;
};

export function ConfigFormFields({ fields, form }: ConfigFormProps) {
  return (
    <>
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
    </>
  );
}
