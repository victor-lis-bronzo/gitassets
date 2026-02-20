import { UserService } from "@gitassets/core";
import { UserWithoutPasswordType } from "@gitassets/packages";
import { PageHeader } from "@/modules/page-header"; 
import { UpdateUserForm } from "../_components/update-user-form";
import { redirect } from "next/navigation";

interface EditUserPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditUserPage({ params }: EditUserPageProps) {
  let initialData: UserWithoutPasswordType | null = null;

  try {
    const id = (await params).id;
    initialData = await UserService.findById(id);
  } catch (error) {
    console.error("Failed to fetch user for editing:", error);
    return redirect("/admin/users");
  }

  if (!initialData) return redirect("/admin/users");

  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/users">Voltar para Usuários</PageHeader.BackLink>
        <PageHeader.Content>
          <PageHeader.Title>Editar Usuário</PageHeader.Title>
          <PageHeader.Description>Editando: {initialData.email}</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-2xl mx-auto">
        <UpdateUserForm user={initialData} />
      </div>
    </div>
  );
}
