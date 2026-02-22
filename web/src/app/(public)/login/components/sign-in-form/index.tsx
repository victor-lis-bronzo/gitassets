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
import { SignInSchema, SignInType } from "@gitassets/packages"
import { ArrowRight } from "lucide-react"
import { signIn } from "next-auth/react"
import { useSearchParams } from "next/navigation"

export function SignInForm() {
  const searchParams = useSearchParams();

  const form = useForm<SignInType>({
    resolver: zodResolver(SignInSchema as any),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  function onSubmit(data: SignInType) {
    signIn("credentials", {
      email: data.email,
      password: data.password,
      callbackUrl: searchParams.get("callbackUrl") || "/",
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5 py-2">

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

        {/* Campo de Senha com Link de recuperação */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between">
                {/* @ts-ignore */}
                <FormLabel className="text-muted-foreground">Senha</FormLabel>
                <a href="/login?tab=forgot-password" className="text-xs text-primary hover:text-primary/80 hover:underline font-medium transition-colors">
                  Esqueceu a senha?
                </a>
              </div>
              <FormControl>
                <Input
                  placeholder="••••••••"
                  type="password"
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
          {form.formState.isSubmitting ? "Entrando..." : "Entrar"}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </form>
    </Form>
  )
}