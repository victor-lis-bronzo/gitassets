import { createTabsForm } from "@/modules/tabs-form";

const TABS_CONFIG = [
  {
    value: "account",
    label: "Conta",
    isVisible: true,
    component: <h1>Formulário de Conta</h1>,
  },
  {
    value: "password",
    label: "Senha",
    isVisible: () => true,
    component: <h1>Formulário de Senha</h1>
  },
] as const;

const AuthTabs = createTabsForm(TABS_CONFIG);

export default function LoginPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-primary-foreground">
      <AuthTabs.Root>
        <AuthTabs.Container defaultValue="account" className="w-125 min-h-72">
          <AuthTabs.List />
          <AuthTabs.Content />
        </AuthTabs.Container>
      </AuthTabs.Root>
    </div>
  );
}