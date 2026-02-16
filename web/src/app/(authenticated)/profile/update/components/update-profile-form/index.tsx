"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  User,
  TextAa,
  MailboxIcon,
  LockIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Loader2Icon } from "lucide-react";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { updateProfile } from "./actions/update-profile";
import { UpdateProfileFormSchema, UpdateProfileFormType } from "./_types/form";
import { signOut } from "next-auth/react";

export function UpdateProfileForm() {
  const router = useRouter();

  const form = useForm<UpdateProfileFormType>({
    resolver: zodResolver(UpdateProfileFormSchema),
    defaultValues: {},
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(data: UpdateProfileFormType) {
    try {
      const response = await updateProfile(data);

      if (response.success) {
        toast.success("Perfil atualizado!", {
          description: "Suas informações foram salvas com sucesso.",
        });

        await signOut({ callbackUrl: "/login" });
      } else {
        toast.error("Erro ao atualizar", {
          description: response.message || "Erro ao atualizar perfil.",
        });
      }
    } catch (error) {
      toast.error("Erro ao atualizar", {
        description: "Ocorreu um erro inesperado. Tente novamente.",
      });
    }
  }

  return (
    <Card className="w-full max-w-lg mx-auto border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Editar Perfil</CardTitle>
        <CardDescription>
          Atualize suas informações pessoais e como elas aparecem nos seus
          cards.
        </CardDescription>
      </CardHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Código de Confirmação</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <ShieldCheckIcon className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Seu código de confirmação"
                        className="pl-9"
                        {...field}
                        type="password"
                      />
                    </div>
                  </FormControl>
                  <FormDescription className="flex justify-between">
                    <span className="text-orange-400">
                      *Esse código foi enviado para seu email, ele é obrigatório
                      para alterar dados do perfil.
                    </span>
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      {/* @ts-ignore */}
                      <Input
                        placeholder="Seu nome"
                        className="pl-9"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormDescription>
                    <span>Escreva apenas se quiser alterar</span>
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <MailboxIcon className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Seu email"
                        className="pl-9"
                        {...field}
                        type="email"
                      />
                    </div>
                  </FormControl>
                  <FormDescription className="flex justify-between">
                    <span>Escreva apenas se quiser alterar</span>
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Senha</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <LockIcon className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Sua senha"
                        className="pl-9"
                        {...field}
                        type="password"
                      />
                    </div>
                  </FormControl>
                  <FormDescription className="flex justify-between">
                    <span>Escreva apenas se quiser alterar</span>
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>

          <CardFooter className="flex justify-between border-t border-border/50 pt-6 mt-6">
            <Button
              variant="ghost"
              type="button"
              onClick={() => router.back()}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="min-w-[120px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                  Salvando
                </>
              ) : (
                "Salvar Alterações"
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
