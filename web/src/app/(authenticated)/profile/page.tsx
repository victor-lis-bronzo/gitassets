import { Metadata } from "next";
import { Profile } from "@/modules/profile";
import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Meu Perfil | GitCards",
  description: "Gerencie sua conta e visualize seus cards.",
};

export default async function ProfilePage() {
  const session = await getServerSession(nextAuthOptions);

  if (!session) {
    return redirect("/login");
  }

  return (
    <Profile.Root>
      <Profile.Header user={session.user} />

      <div className="text-center py-10 text-muted-foreground border border-dashed rounded-lg">
        Conteúdo das Tabs (Meus Cards, Histórico) será implementado em breve.
      </div>
    </Profile.Root>
  );
}
