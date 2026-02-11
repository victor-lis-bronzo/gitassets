import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Profile } from "@/modules/profile";
import { CalendarIcon, PencilSimpleIcon, CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
  title: "Meu Perfil | GitCards",
};

export default async function ProfilePage() {
  const session = await getServerSession(nextAuthOptions);
  const user = session?.user;

  if (!user) return null;
  
  const initials = user.name?.slice(0, 2).toUpperCase() || "US";
  const formattedDate = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(new Date(user.createdAt));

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

        <Profile.Header.Actions>
          <Button variant="outline" size="sm" className="gap-2">
            <PencilSimpleIcon size={16} />
            <span className="hidden sm:inline">Editar Perfil</span>
          </Button>
        </Profile.Header.Actions>
      </Profile.Header.Root>

      <div className="border border-dashed p-10 rounded-lg text-muted-foreground text-center">
        Abas de Conteúdo (Cards, Histórico)
      </div>
    </Profile.Root>
  );
}