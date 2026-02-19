import { createTabsForm } from "@/modules/tabs-form";
import { SignInForm } from "./components/sign-in-form";
import { SignUpForm } from "./components/sign-up-form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ForgotPasswordForm } from "./components/forgot-password-form";

const TABS_CONFIG = [
  {
    value: "signup",
    label: "Criar Conta",
    description: "Novo por aqui? Crie uma conta!",
    component: <SignUpForm />,
  },
  {
    value: "login",
    label: "Entrar",
    description: "Já possui uma conta? Entre agora!",
    component: <SignInForm />,
  },
  {
    value: "forgot-password",
    label: "Esqueci minha senha",
    description: "Esqueci minha senha? Sem problemas!",
    component: <ForgotPasswordForm />,
    isVisible: false,
  },
];

const AuthTabs = createTabsForm(TABS_CONFIG);

type LoginPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const defaultTab = typeof params.tab === "string" ? params.tab : "login";

  return (
    <div className="flex justify-center items-center my-8 bg-primary-foreground">
      <AuthTabs.Root>
        <AuthTabs.Container defaultValue={defaultTab} className="w-125 min-h-72">
          <AuthTabs.Header className="flex flex-col justify-center items-center pb-6">
            <h1 className="text-2xl font-bold">Acessar a plataforma</h1>
            <p className="text-sm text-muted-foreground">Comece agora mesmo!</p>
          </AuthTabs.Header>
          <AuthTabs.List />
          <AuthTabs.Content />
          <AuthTabs.Footer className="flex justify-center pt-6">
            <Link href="/" className="flex items-center text-sm text-muted-foreground hover:underline">
              <ArrowLeft className="mr-2" /> Voltar para Home
            </Link>
          </AuthTabs.Footer>
        </AuthTabs.Container>
      </AuthTabs.Root>
    </div>
  );
}