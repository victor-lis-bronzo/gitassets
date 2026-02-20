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
import { ArrowRight, User, Mail, Lock } from "lucide-react";
import verifyAccountAction from "./actions/verify-account";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

import { VerifyAccountSchema, verifyAccountType } from "./_types/form";

export function VerifyAccountForm() {
  const router = useRouter();
  const { update } = useSession();
  const form = useForm<verifyAccountType>({
    resolver: zodResolver(VerifyAccountSchema),
    defaultValues: {
      code: "",
    },
  });

  async function onSubmit(data: verifyAccountType) {
    try {
      const result = await verifyAccountAction(data);

      if (result.success) {
        toast.success(
          result.message ||
          "Conta verificada com sucesso! Faça login para continuar.",
          { duration: 2000 },
        );

        toast.info(
          "Como recompensa você ganhou 60 créditos para usar no Git Assets!",
          { duration: 2000 },
        );

        await update()
        .finally(() => {
          router.push("/profile");
        })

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
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full space-y-5 py-2"
      >
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              {/* @ts-ignore */}
              <FormLabel className="text-muted-foreground">
                Código de Verificação
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground/50" />
                  <Input
                    placeholder="Digite o código de verificação"
                    type="text"
                    className="h-11 pl-10 bg-secondary/50 border-transparent focus:border-primary/50 hover:bg-secondary/80 transition-all duration-200"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-11 text-base font-bold shadow-[0_0_10px_rgba(52,223,139,0.2)] hover:shadow-[0_0_20px_rgba(52,223,139,0.4)] transition-all duration-300"
        >
          {form.formState.isSubmitting
            ? "Verificando Código..."
            : "Verificar Código"}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </form>
    </Form>
  );
}
