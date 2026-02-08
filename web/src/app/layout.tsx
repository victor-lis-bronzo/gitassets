import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";
import { Header } from "@/modules/header";
import Link from "next/link";
import {
  LogIn,
  UserCircle2,
  LayoutGrid,
  Info,
  Tags,
  MenuIcon,
} from "lucide-react";
import { Footer } from "@/modules/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Git Cards - Marketplace for Developers",
  description: "Buy reusable visual assets for your GitHub profile.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased w-11/12 max-w-7xl mx-auto`}
      >
        <Providers>
          <Header.Root className="py-4">
            <Header.Logo>
              <span className="text-white font-bold text-xl">Git</span>
              <span className="text-foreground font-bold text-xl">Cards</span>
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
                  href="#"
                  className="hover:text-foreground transition-colors text-sm font-medium text-muted-foreground"
                >
                  Como Funciona
                </Link>
                <Link
                  href="#"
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

                <Header.Menu.Content className="bg-background border border-foregrounddd/20 text-white min-w-[200px]">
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

                  <Header.Action.Signed href="/">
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
          {children}
          <Footer.Root>
            <Footer.Content>
              <Footer.Logo>
                <div className="flex items-center gap-2 font-bold text-xl">
                  <div className="h-8 w-8 rounded-lg bg-primary" /> GitCards
                </div>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Crie cards incríveis para seus repositórios e melhore sua
                  presença no GitHub.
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

              {/* <Footer.Column>
                <Footer.Title>Recursos</Footer.Title>
                <Footer.Link href="/docs">Documentação</Footer.Link>
                <Footer.Link href="/blog">Blog</Footer.Link>
                <Footer.Link href="/community">Comunidade</Footer.Link>
              </Footer.Column>

              <Footer.Column>
                <Footer.Title>Empresa</Footer.Title>
                <Footer.Link href="/about">Sobre</Footer.Link>
                <Footer.Link href="/contact">Contato</Footer.Link>
                <Footer.Link href="/terms">Termos de Uso</Footer.Link>
              </Footer.Column> */}
            </Footer.Content>

            <Footer.Bottom>
              <p>
                © {new Date().getFullYear()} GitCards. Todos os direitos
                reservados.
              </p>
              <div className="flex gap-4">
                <Footer.Link href="https://linkedin.com/in/victor-lis-bronzo">
                  Linkedin
                </Footer.Link>
                <Footer.Link href="https://github.com/victor-lis">
                  GitHub
                </Footer.Link>
              </div>
            </Footer.Bottom>
          </Footer.Root>
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}
