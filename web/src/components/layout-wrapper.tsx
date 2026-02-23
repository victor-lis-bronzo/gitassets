import Link from "next/link";
import { LogIn, UserCircle2, LayoutGrid, Info, Tags } from "lucide-react";
import { Header } from "@/modules/header";
import { Footer } from "@/modules/footer";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <>
      <Header.Root className="py-4">
        <Header.Logo>
          <span className="text-white font-bold text-xl">Git</span>{" "}
          <span className="text-foreground font-bold text-xl">Assets</span>
        </Header.Logo>

        <div className="hidden md:flex flex-1 items-center gap-6 justify-end lg:justify-between lg:gap-0">
          <Header.Nav className="lg:mx-auto">
            <Link
              href="/marketplace"
              className="hover:text-foreground transition-colors text-sm font-medium text-muted-foreground"
            >
              Marketplace
            </Link>
            <Link
              href="/docs"
              className="hover:text-foreground transition-colors text-sm font-medium text-muted-foreground"
            >
              Como Funciona?
            </Link>
            <Link
              href="/pricing"
              className="hover:text-foreground transition-colors text-sm font-medium text-muted-foreground"
            >
              Preços
            </Link>
          </Header.Nav>

          <div className="flex items-center gap-2">
            <Header.Action.Signed href="/profile">
              <UserCircle2 className="size-4.5" />
              <span>Perfil</span>
            </Header.Action.Signed>

            <Header.Action.Unsigned href="/login">
              <LogIn className="size-4.5" />
              <span>Entrar</span>
            </Header.Action.Unsigned>

            <Header.Credits />
          </div>
        </div>

        <div className="flex md:hidden">
          <Header.Menu.Root>
            <Header.Menu.Trigger />

            <Header.Menu.Content className="bg-background border border-foreground/20 text-white min-w-[200px]">
              <Header.Menu.Label className="text-white font-semibold">
                Navegação
              </Header.Menu.Label>

              <Header.Menu.Item href="/marketplace">
                <LayoutGrid className="mr-2 size-4 text-foreground" />
                <span>Marketplace</span>
              </Header.Menu.Item>
              <Header.Menu.Item href="/docs">
                <Info className="mr-2 size-4 text-foreground" />
                <span>Como Funciona?</span>
              </Header.Menu.Item>
              <Header.Menu.Item href="/pricing">
                <Tags className="mr-2 size-4 text-foreground" />
                <span>Preços</span>
              </Header.Menu.Item>

              <Header.Menu.Separator />

              <Header.Action.Signed href="/profile">
                <UserCircle2 className="mr-2 size-4.5" />
                <span>Perfil</span>
              </Header.Action.Signed>

              <Header.Action.Unsigned href="/login">
                <LogIn className="mr-2 size-4.5" />
                <span>Entrar</span>
              </Header.Action.Unsigned>
            </Header.Menu.Content>
          </Header.Menu.Root>
        </div>
      </Header.Root>

      <main className="w-11/12 max-w-7xl mx-auto">{children}</main>

      <Footer.Root>
        <Footer.Content>
          <Footer.Logo>
            <div className="flex items-center gap-2 font-bold text-xl">
              {/* <div className="h-8 w-8 rounded-lg bg-primary" /> */}
              <span className="text-white font-bold text-xl">Git</span>{" "}
              <span className="text-foreground font-bold text-xl">Assets</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Compre cards incríveis para seus repositórios e melhore sua presença
              no GitHub.
            </p>
          </Footer.Logo>

          <Footer.Column />

          <Footer.Column />

          <Footer.Column>
            <Footer.Title>Produto</Footer.Title>
            <Footer.Link href="/marketplace">Marketplace</Footer.Link>
            <Footer.Link href="/docs">Como funciona?</Footer.Link>
            <Footer.Link href="/pricing">Preços</Footer.Link>
          </Footer.Column>
        </Footer.Content>

        <Footer.Bottom>
          <p>
            © {new Date().getFullYear()} Git Assets. Todos os direitos reservados. Criado e desenvolvido por Victor Lis Bronzo.
          </p>
          <div className="flex gap-4">
            <Footer.Link
              href="mailto:victorlisbronzo1@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Precisa de ajuda? Contate o suporte em victorlisbronzo1@gmail.com
            </Footer.Link>
            <Footer.Link
              href="https://linkedin.com/in/victor-lis-bronzo"
              target="_blank"
              rel="noopener noreferrer"
            >
              Linkedin
            </Footer.Link>
            <Footer.Link
              href="https://github.com/victor-lis"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Footer.Link>
          </div>
        </Footer.Bottom>
      </Footer.Root>
    </>
  );
}