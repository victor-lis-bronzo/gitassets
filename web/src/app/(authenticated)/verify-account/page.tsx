import { createTabsForm } from "@/modules/tabs-form";
import { VerifyAccountForm } from "./components/verify-account-form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { redirect } from "next/navigation";
import { AuthCodeService, ResendService } from "@gitcards/core";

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

  const { code } = await AuthCodeService.create({
    type: "ACCOUNT_VALIDATION",
    userId: user.id,
  })

  await ResendService.sendVerificationEmail({
    to: user.email,
    name: user.name || "Usuário - Git Cards",
    code,
  })

  return (
    <div className="flex justify-center items-center my-8 bg-primary-foreground">
      <AuthTabs.Root>
        <AuthTabs.Container
          defaultValue="verify-account"
          className="w-125 min-h-72"
        >
          <AuthTabs.Header className="flex flex-col justify-center items-center pb-6">
            <h1 className="text-2xl font-bold">Verificar conta</h1>
            <p className="text-sm text-muted-foreground">
              Verifique sua conta para continuar! Foi enviado um email para{" "}
              <span className="font-medium text-primary">{user.email}</span> com
              o código para verificação.
            </p>
          </AuthTabs.Header>
          <AuthTabs.List />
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
