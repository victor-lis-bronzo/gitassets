import { createTabsForm } from "@/modules/tabs-form";

const TABS_CONFIG = [
  { value: "account", label: "Conta", isVisible: () => true, component: () => "Conta" },
  { value: "password", label: "Senha", isVisible: () => true, component: () => "Senha" },
  { value: "preferences", label: "Preferências", isVisible: () => true, component: () => "Preferências" },
] as const;

const AuthTabs = createTabsForm(TABS_CONFIG);

export default function ExamplePage() {
  return (
    <AuthTabs.Root>
      <AuthTabs.Container defaultValue="account" className="w-[500px]">
        <AuthTabs.List />
        <AuthTabs.Content />
      </AuthTabs.Container>
    </AuthTabs.Root>
  );
}