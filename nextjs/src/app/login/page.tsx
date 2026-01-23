import { createTabsForm } from "@/modules/tabs-form";
import { SignInForm } from "./components/sign-in";

const TABS_CONFIG = [
  {
    value: "signup",
    label: "Criar Conta",
    component: () => <h1>lucas</h1>
  },
  {
    value: "login",
    label: "Entrar",
    description: "Já possui uma conta? Entre agora!",
    component: () => <SignInForm />
  }
];

const AuthTabs = createTabsForm(TABS_CONFIG);

export default function LoginPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-primary-foreground">
      <AuthTabs.Root>
        <AuthTabs.Container defaultValue="signup" className="w-125 min-h-72">
          <AuthTabs.List />
          <AuthTabs.Content />
        </AuthTabs.Container>
      </AuthTabs.Root>
    </div>
  );
}