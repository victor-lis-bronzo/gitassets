import { ArrowLeft, ClockFading, Coins } from "lucide-react";

import { VerifyAccountForm } from "./components/verify-account-form";
import { createTabsForm } from "@/modules/tabs-form";

import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";

import { AuthCodeService, ResendService } from "@gitcards/core";
import { SendMailAction } from "./_actions/send-mail";

const TABS_CONFIG = [
  {
    value: "verify-account",
    label: "Verificar Conta",
    description: "Verifique sua conta para continuar!",
    component: <VerifyAccountForm />,
  },
];

const AuthTabs = createTabsForm(TABS_CONFIG);

export default async function VerifyAccountPage() {
  const session = await getServerSession(nextAuthOptions);

  if (!session || !session.user || !session.user.email) {
    return redirect("/login");
  }

  const { user } = session;

  if (user.isVerified) {
    return redirect("/");
  }

  await SendMailAction();

  return (
    <div className="flex justify-center items-center my-2 bg-primary-foreground">
      <AuthTabs.Root>
        <AuthTabs.Container
          defaultValue="verify-account"
          className="w-125 min-h-72"
        >
          <AuthTabs.Header className="flex flex-col justify-center items-center pb-6">
            <h1 className="text-2xl font-bold">Verificar conta</h1>
            <ul className="mt-4 space-y-4">
              <li className="text-sm text-muted-foreground">
                Foi enviado um email para{" "}
                <span className="font-medium text-primary">{user.email}</span> com
                o código para verificação.
              </li>
              <li className="font-medium text-sm text-primary inline-flex items-center gap-1 whitespace-nowrap">
                <ClockFading className="w-4 h-4" /> O código expira em 15 minutos!
              </li>
              <li className="text-sm text-muted-foreground">
                Caso expire, será necessário voltar para a tela <a href="/profile" className="font-medium text-sm text-primary inline-flex items-center gap-1 whitespace-nowrap">/profile</a> e clicar em "Verificar conta" novamente.
              </li>
              <li className="text-sm text-muted-foreground">
                * Verificar a conta é importante para garantir a segurança e autenticidade dos usuários,
                isso permite que seja possível recuperar a conta em caso de perda de acesso, além de evitar fraudes e garantir que as informações do usuário sejam protegidas.
              </li>
              <li className="text-sm text-muted-foreground">
                * Como além de devs, somos usuários, entendemos que às vezes esse processo é meio chato,
                então como recompensa para nossos usuários, ao verificar a conta, eles ganham:
              </li>
              <li className="font-medium text-sm text-primary inline-flex items-center gap-1 whitespace-nowrap">
                <Coins className="w-4 h-4" /> 60 Créditos por verificar a conta!
              </li>
            </ul>
          </AuthTabs.Header>
          {/* <AuthTabs.List /> */}
          <AuthTabs.Content />
          <AuthTabs.Footer className="flex justify-center pt-6">
            <Link
              href="/"
              className="flex items-center text-sm text-muted-foreground hover:underline"
            >
              <ArrowLeft className="mr-2" /> Voltar para Home
            </Link>
          </AuthTabs.Footer>
        </AuthTabs.Container>
      </AuthTabs.Root>
    </div>
  );
}
