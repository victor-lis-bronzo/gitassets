import { createTabsForm } from "@/modules/tabs-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const TABS_CONFIG = [
  { value: "account", label: "Conta", isVisible: () => true },
  { value: "password", label: "Senha", isVisible: () => true },
  { value: "preferences", label: "Preferências", isVisible: () => true },
] as const;

const AuthTabs = createTabsForm(TABS_CONFIG);

export default function ExamplePage() {
  return (
    <AuthTabs.Root>
      <AuthTabs.Container defaultValue="account" className="w-[500px]">
        <AuthTabs.List />

        <AuthTabs.Content value="account">
          <Card>
            <CardHeader><CardTitle>Dados da Conta</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <Label>Nome</Label>
                <Input defaultValue="Victor Lis" />
              </div>
              <Button>Salvar</Button>
            </CardContent>
          </Card>
        </AuthTabs.Content>

        <AuthTabs.Content value="password">
          <Card>
            <CardHeader><CardTitle>Alterar Senha</CardTitle></CardHeader>
            <CardContent>
              <Input type="password" placeholder="Nova senha" />
            </CardContent>
          </Card>
        </AuthTabs.Content>

        <AuthTabs.Content value="preferences">
          <Card>
            <CardContent className="pt-6">Configurações aqui...</CardContent>
          </Card>
        </AuthTabs.Content>

      </AuthTabs.Container>
    </AuthTabs.Root>
  );
}