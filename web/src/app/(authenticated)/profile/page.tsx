import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Profile } from "@/modules/profile";
import {
  CalendarIcon,
  CheckSquareOffsetIcon,
  CheckCircleIcon,
  SignOutIcon,
  PencilSimpleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { getServerSession } from "next-auth";
import { cn } from "@/lib/utils";
import Link from "next/link";

import {
  UserCardService,
  PaymentService,
  UserCardCategoryService,
} from "@gitassets/core";
import { ShieldCheckIcon } from "@phosphor-icons/react/ssr";
import { isAuthorized } from "@/utils/auth/is-admin";

export const metadata: Metadata = {
  title: "Meu Perfil | Git Assets",
};

interface ProfilePageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const params = await searchParams;
  const categoryId = params.category;

  const session = await getServerSession(nextAuthOptions);
  const user = session?.user;

  if (!user) return null;

  const initials =
    user.name
      ?.split(" ")
      .slice(0, 3)
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "US";

  const formattedDate = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(new Date(user.createdAt));

  const userCards = await UserCardService.findMany({
    userId: user.id,
    userCardCategoryId: categoryId,
  });
  const payments = await PaymentService.findManyByUserId(user.id);
  const categories = await UserCardCategoryService.listByUserId({
    userId: user.id,
  });

  const isAdmin = isAuthorized(user);

  return (
    <Profile.Root>
      <Profile.Header.Root>
        <Profile.Header.Avatar src={user.image} fallback={initials} />

        <Profile.Header.Content>
          <div className="flex items-center gap-1 justify-center md:justify-start">
            <Profile.Header.Title>{user.name}</Profile.Header.Title>
            {user.isVerified ? (
              <CheckCircleIcon
                className="text-primary"
                weight="fill"
                size={20}
              />
            ) : (
              <Link
                href="/verify-account"
                className={cn(
                  "text-sm text-primary/80 hover:text-primary transition-colors",
                  "ml-1 flex justify-center items-center gap-1",
                )}
              >
                <CheckSquareOffsetIcon size={16} />
                <span>Verificar conta</span>
              </Link>
            )}
          </div>

          <Profile.Header.Description>{user.email}</Profile.Header.Description>

          <Profile.Header.Meta>
            <Badge variant="secondary" className="gap-1 font-normal">
              <CalendarIcon size={14} />
              Membro desde {formattedDate}
            </Badge>
            <Badge
              variant="outline"
              className="border-primary/20 text-primary bg-primary/5"
            >
              {user.credits} Créditos
            </Badge>
          </Profile.Header.Meta>
        </Profile.Header.Content>

        <Profile.Header.Actions>
          <Link href="/profile/update">
            <Button variant="outline" size="sm" className="gap-2">
              <PencilSimpleIcon size={16} />
              <span className="hidden sm:inline">Editar Perfil</span>
            </Button>
          </Link>
          {isAdmin && (
            <Link href="/admin">
              <Button variant="outline" size="sm" className="gap-2">
                <ShieldCheckIcon size={16} />
                <span className="hidden sm:inline">Admin</span>
              </Button>
            </Link>
          )}
        </Profile.Header.Actions>
      </Profile.Header.Root>

      <Profile.Tabs.Root defaultValue="cards">
        <Profile.Tabs.List>
          <Profile.Tabs.Trigger value="cards">Meus Cards</Profile.Tabs.Trigger>
          <Profile.Tabs.Trigger value="categories">
            Minhas Categorias
          </Profile.Tabs.Trigger>
          <Profile.Tabs.Trigger value="history">
            Histórico de Compras
          </Profile.Tabs.Trigger>
        </Profile.Tabs.List>

        <Profile.Tabs.Content value="cards">
          <Profile.CardsFilter categories={categories} />
          <Profile.CardsList cards={userCards} categories={categories} />
        </Profile.Tabs.Content>

        <Profile.Tabs.Content value="categories">
          <Profile.CategoriesList categories={categories} />
        </Profile.Tabs.Content>

        <Profile.Tabs.Content value="history">
          <Profile.HistoryList payments={payments} />
        </Profile.Tabs.Content>
      </Profile.Tabs.Root>

      <footer className="w-full flex items-center justify-center mt-10 gap-4">
        <Button variant="outline">
          <Link href="/sign-out" className="flex items-center justify-center">
            <SignOutIcon className="mr-2" />
            <span>Sair</span>
          </Link>
        </Button>
      </footer>
    </Profile.Root>
  );
}
