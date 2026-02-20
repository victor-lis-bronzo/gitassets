import { UserService } from "@gitassets/core";
import { UserWithoutPasswordType } from "@gitassets/packages";
import { PageHeader } from "@/modules/page-header";
import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";

interface UserViewPageProps {
  params: Promise<{ id: string }>;
}

export default async function UserViewPage({ params }: UserViewPageProps) {
  let user: UserWithoutPasswordType | null = null;

  try {
    const id = (await params).id;
    user = await UserService.findById(id);
  } catch (error) {
    console.error("Failed to fetch user for viewing:", error);
    return redirect("/admin/users");
  }

  if (!user) return redirect("/admin/users");

  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/users">
          Voltar para Usuários
        </PageHeader.BackLink>

        <PageHeader.Content>
          <PageHeader.Title>Visualizar Usuário</PageHeader.Title>
          <PageHeader.Description>{user.email}</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-card p-6 rounded-lg shadow-sm border space-y-4">
          <h2 className="text-xl font-semibold border-b pb-2">Informações da Conta</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
            <div>
              <p className="text-sm text-muted-foreground">ID do Usuário:</p>
              <p className="font-mono text-xs">{user.id}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">E-mail:</p>
              <p className="font-medium">{user.email}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Nome:</p>
              <p className="font-medium">{user.name || "Sem nome"}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Cargo:</p>
              <Badge variant={user.role === "ADMIN" ? "default" : "secondary"}>
                {user.role}
              </Badge>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Saldo de Créditos:</p>
              <p className="font-medium text-lg">{user.credits} Créditos</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Status de Verificação:</p>
              <Badge variant={user.isVerified ? "outline" : "destructive"}>
                {user.isVerified ? "Verificado" : "Não verificado"}
              </Badge>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Conta criada em:</p>
              <p className="font-medium">{new Date(user.createdAt).toLocaleString("pt-BR")}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Última atualização:</p>
              <p className="font-medium">{new Date(user.updatedAt).toLocaleString("pt-BR")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
