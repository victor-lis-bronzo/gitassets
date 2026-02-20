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
import { ArrowRight } from "lucide-react";
import { ForgotPasswordSchema, ForgotPasswordType } from "./_types/form";
import ForgotPasswordAction from "./actions/forgot-password";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function ForgotPasswordForm() {
  const form = useForm<ForgotPasswordType>({
    resolver: zodResolver(ForgotPasswordSchema as any),
    defaultValues: {
      email: "",
    },
  });

  const route = useRouter();

  async function onSubmit(data: ForgotPasswordType) {
    const response = await ForgotPasswordAction(data);
    if (response.success) {
      toast.success(response.message);
      form.reset();
      route.replace("/login?tab=login");
    } else {
      toast.error(response.error);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full space-y-5 py-2"
      >
        <h2 className="text-2xl font-bold text-white text-center">
          Como funciona?
        </h2>

        <p className="text-sm text-muted-foreground text-center">
          Insira seu email e enviaremos um código de acesso para você entrar
          rapidamente, como se fosse sua senha na tela de{" "}
          <a href="/login?tab=login" className="text-primary hover:underline">
            login
          </a>
          , sem complicações. Esse código é válido por 15 minutos, então fique
          atento à sua caixa de entrada!
        </p>

        {/* Campo de Email */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              {/* @ts-ignore */}
              <FormLabel className="text-muted-foreground">Email</FormLabel>
              <FormControl>
                <Input
                  placeholder="exemplo@gitassets.io"
                  type="email"
                  className="h-11 bg-secondary/50 border-transparent focus:border-primary/50 hover:bg-secondary/80 transition-all duration-200"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-11 mt-4 text-base font-bold shadow-[0_0_10px_rgba(52,223,139,0.2)] hover:shadow-[0_0_20px_rgba(52,223,139,0.4)] transition-all duration-300"
        >
          {form.formState.isSubmitting ? "Enviando..." : "Enviar Código"}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </form>
    </Form>
  );
}
