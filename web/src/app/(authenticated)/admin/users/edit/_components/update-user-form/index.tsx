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
  FormDescription,
} from "@/components/ui/form";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { UserWithoutPasswordType, userRole } from "@gitassets/packages";
import { z } from "zod";
import updateUserAdminAction from "../../_actions/update-user";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const FormSchema = z.object({
  id: z.string(),
  name: z.string().min(2, "Nome é obrigatório").nullable(),
  email: z.string().email("E-mail inválido"),
  credits: z.number().int().min(0, "Créditos não podem ser negativos"),
  role: userRole,
  isVerified: z.boolean(),
  password: z.string().optional(),
});

type FormType = z.infer<typeof FormSchema>;

interface UpdateUserFormProps {
  user: UserWithoutPasswordType;
}

export function UpdateUserForm({ user }: UpdateUserFormProps) {
  const router = useRouter();

  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      id: user.id,
      name: user.name || "",
      email: user.email,
      credits: user.credits,
      role: user.role,
      isVerified: user.isVerified,
      password: "",
    },
  });

  async function onSubmit(data: FormType) {
    try {
      const result = await updateUserAdminAction(data);

      if (result.success) {
        toast.success(result.message || "Usuário atualizado com sucesso!");
        router.push("/admin/users");
      } else {
        if (result.errors) {
          Object.entries(result.errors).forEach(([key, messages]) => {
            form.setError(key as any, { message: messages[0] });
          });
        }
        toast.error(result.error || "Erro ao atualizar usuário.");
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
              <FormLabel>Nome</FormLabel>
              <FormControl>
                <Input placeholder="Nome completo" {...field} value={field.value || ""} />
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
              <FormLabel>E-mail</FormLabel>
              <FormControl>
                <Input placeholder="email@exemplo.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="credits"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Créditos</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    {...field} 
                    onChange={(e) => field.onChange(parseInt(e.target.value))} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cargo</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um cargo" />
                    </SelectTrigger>
                  </FormControl>
                  {/* @ts-ignore */}
                  <SelectContent>
                    {/* @ts-ignore */}
                    <SelectItem value="USER">USER (Usuário)</SelectItem>
                    {/* @ts-ignore */}
                    <SelectItem value="ADMIN">ADMIN (Administrador)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Senha (Opcional)</FormLabel>
              <FormControl>
                <Input type="password" placeholder="Nova senha (deixe em branco para manter)" {...field} />
              </FormControl>
              <FormDescription>Só preencha se desejar trocar a senha do usuário.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isVerified"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Conta Verificada</FormLabel>
              <Select 
                onValueChange={(val) => field.onChange(val === "true")} 
                defaultValue={field.value ? "true" : "false"}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o status" />
                  </SelectTrigger>
                </FormControl>
                {/* @ts-ignore */}
                <SelectContent>
                  {/* @ts-ignore */}
                  <SelectItem value="true">Verificado</SelectItem>
                  {/* @ts-ignore */}
                  <SelectItem value="false">Não verificado</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>
                Define se o usuário já validou seu e-mail.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          {form.formState.isSubmitting ? "Salvando..." : "Salvar Alterações"}
        </Button>
      </form>
    </Form>
  );
}