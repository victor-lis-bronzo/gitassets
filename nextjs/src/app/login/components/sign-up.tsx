"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { SignUpSchema, SignUpType } from "@gitcards/packages/schemas/auth/sign-up"
import { ArrowRight, User, Mail, Lock } from "lucide-react"

export function SignUpForm() {
  const form = useForm<SignUpType>({
    resolver: zodResolver(SignUpSchema as any),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  function onSubmit(data: SignUpType) {
    console.log(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5 py-2">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              {/* @ts-ignore */}
              <FormLabel className="text-muted-foreground">Nome Completo</FormLabel>
              <FormControl>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground/50" />
                  <Input
                    placeholder="Como você quer ser chamado?"
                    className="h-11 pl-10 bg-secondary/50 border-transparent focus:border-primary/50 hover:bg-secondary/80 transition-all duration-200"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              {/* @ts-ignore */}
              <FormLabel className="text-muted-foreground">Email Profissional</FormLabel>
              <FormControl>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground/50" />
                  <Input
                    placeholder="seu.email@exemplo.com"
                    type="email"
                    className="h-11 pl-10 bg-secondary/50 border-transparent focus:border-primary/50 hover:bg-secondary/80 transition-all duration-200"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              {/* @ts-ignore */}
              <FormLabel className="text-muted-foreground">Crie uma Senha</FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground/50" />
                  <Input
                    placeholder="No mínimo 8 caracteres"
                    type="password"
                    className="h-11 pl-10 bg-secondary/50 border-transparent focus:border-primary/50 hover:bg-secondary/80 transition-all duration-200"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="text-xs text-muted-foreground text-center px-4">
          Ao clicar em continuar, você concorda com nossos <a href="#" className="underline hover:text-primary">Termos de Serviço</a> e <a href="#" className="underline hover:text-primary">Política de Privacidade</a>.
        </div>

        {/* Botão de Submit */}
        <Button
          type="submit"
          className="w-full h-11 text-base font-bold shadow-[0_0_10px_rgba(52,223,139,0.2)] hover:shadow-[0_0_20px_rgba(52,223,139,0.4)] transition-all duration-300"
        >
          Criar Conta Grátis
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </form>
    </Form>
  )
}