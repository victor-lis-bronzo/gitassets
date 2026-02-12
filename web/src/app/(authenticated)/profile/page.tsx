import { Metadata } from "next";
import { Profile } from "@/modules/profile";
import { redirect } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { CalendarIcon, CheckCircleIcon } from "@phosphor-icons/react/ssr";

import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";

import { UserCardService, PaymentService } from '@gitcards/core'

export const metadata: Metadata = {
  title: "Meu Perfil | GitCards",
  description: "Gerencie sua conta e visualize seus cards.",
};

export default async function ProfilePage() {
  const session = await getServerSession(nextAuthOptions);
  const user = session?.user;

  if (!user) return redirect("/login");

  const userCards = await UserCardService.findMany(user.id);
  const payments = await PaymentService.findManyByUserId(user.id);

  const formattedDate = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(new Date(user.createdAt));

  const initials = (user.name || "U S")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <Profile.Root>
      <Profile.Header.Root>

        <Profile.Header.Avatar
          src={user.image}
          fallback={initials}
        />

        <Profile.Header.Content>
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <Profile.Header.Title>{user.name}</Profile.Header.Title>
            {user.isVerified && (
              <CheckCircleIcon className="text-primary" weight="fill" size={20} />
            )}
          </div>

          <Profile.Header.Description>{user.email}</Profile.Header.Description>

          <Profile.Header.Meta>
            <Badge variant="secondary" className="gap-1 font-normal">
              <CalendarIcon size={14} />
              Membro desde {formattedDate}
            </Badge>
            <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5">
              {user.credits} Créditos
            </Badge>
          </Profile.Header.Meta>
        </Profile.Header.Content>

        {/* <Profile.Header.Actions>
          <Button variant="outline" size="sm" className="gap-2">
            <PencilSimple size={16} />
            <span className="hidden sm:inline">Editar Perfil</span>
          </Button>
        </Profile.Header.Actions> */}

      </Profile.Header.Root>

      <Profile.Tabs.Root defaultValue="cards">
        <Profile.Tabs.List>
          <Profile.Tabs.Trigger value="cards">Meus Cards</Profile.Tabs.Trigger>
          <Profile.Tabs.Trigger value="history">Histórico de Compras</Profile.Tabs.Trigger>
          <Profile.Tabs.Trigger value="settings">Configurações</Profile.Tabs.Trigger>
        </Profile.Tabs.List>

        <Profile.Tabs.Content value="cards">
          <Profile.CardsList cards={userCards} />
        </Profile.Tabs.Content>

        {/* <Profile.Tabs.Content value="history">
          <Profile.HistoryList payments={payments} />
        </Profile.Tabs.Content> */}

        <Profile.Tabs.Content value="settings">
          <div className="p-8 text-center text-muted-foreground bg-card border border-dashed rounded-lg">
            Em breve
          </div>
        </Profile.Tabs.Content>
      </Profile.Tabs.Root>

    </Profile.Root>
  );
}
