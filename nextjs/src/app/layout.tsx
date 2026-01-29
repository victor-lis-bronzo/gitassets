import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";
import { Header } from "@/modules/header";
import Link from "next/link";
import { LogIn, UserCircle2, LayoutGrid, Info, Tags, MenuIcon } from "lucide-react";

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
          {/* Header com padding vertical */}
          <Header.Root className="py-4">

            {/* 1. LOGO: Sempre à esquerda */}
            <Header.Logo>
              <span className="text-white font-bold text-xl">Git</span>
              <span className="text-[#2DDC84] font-bold text-xl">Cards</span>
            </Header.Logo>

            {/* 2. ÁREA DESKTOP & TABLET 
                - md (Tablet): justify-end (Nav e Actions juntos na direita)
                - lg (Desktop): Nav ganha mx-auto e vai para o centro
            */}
            <div className="hidden md:flex flex-1 items-center gap-6 justify-end lg:justify-between lg:gap-0">

              {/* Nav centralizada no Desktop via lg:mx-auto */}
              <Header.Nav className="lg:mx-auto">
                <Link href="#" className="hover:text-[#2DDC84] transition-colors text-sm font-medium text-muted-foreground">
                  Marketplace
                </Link>
                <Link href="#" className="hover:text-[#2DDC84] transition-colors text-sm font-medium text-muted-foreground">
                  Como Funciona
                </Link>
                <Link href="#" className="hover:text-[#2DDC84] transition-colors text-sm font-medium text-muted-foreground">
                  Preços
                </Link>
              </Header.Nav>

              {/* Actions na direita */}
              <div className="flex items-center gap-2">
                <Header.Action.Signed href="/dashboard">
                  <UserCircle2 className="mr-2 size-4.5" />
                  <span>Perfil</span>
                </Header.Action.Signed>

                <Header.Action.Unsigned href="/login">
                  <LogIn className="mr-2 size-4.5" />
                  <span>Entrar</span>
                </Header.Action.Unsigned>
              </div>
            </div>

            {/* 3. ÁREA MOBILE
                - Apenas visível em telas menores que md
            */}
            <div className="flex md:hidden">
              <Header.Menu.Root>
                <Header.Menu.Trigger>
                  <MenuIcon className="size-6 text-white" />
                </Header.Menu.Trigger>

                {/* Dropdown UI Conectada:
                    - Fundo escuro (#0b1f3a)
                    - Borda verde sutil
                    - Texto branco
                */}
                <Header.Menu.Content className="bg-[#0b1f3a] border border-[#2DDC84]/20 text-white min-w-[200px]">
                  <Header.Menu.Label className="text-muted-foreground">Navegação</Header.Menu.Label>

                  <Header.Menu.Item href="#">
                    <LayoutGrid className="mr-2 size-4 text-[#2DDC84]" />
                    <span>Marketplace</span>
                  </Header.Menu.Item>
                  <Header.Menu.Item href="#">
                    <Info className="mr-2 size-4 text-[#2DDC84]" />
                    <span>Como Funciona</span>
                  </Header.Menu.Item>
                  <Header.Menu.Item href="#">
                    <Tags className="mr-2 size-4 text-[#2DDC84]" />
                    <span>Preços</span>
                  </Header.Menu.Item>

                  {/* <Header.Menu.Separator className="bg-[#2DDC84]/20" /> */}

                  <Header.Menu.Label className="text-muted-foreground">Conta</Header.Menu.Label>

                  <Header.Menu.Item href="/dashboard">
                    <UserCircle2 className="mr-2 size-4 text-[#2DDC84]" />
                    <span>Meu Perfil</span>
                  </Header.Menu.Item>

                  <Header.Menu.Item href="/login" className="text-[#2DDC84] focus:bg-[#2DDC84]/10">
                    <LogIn className="mr-2 size-4" />
                    <span>Fazer Login</span>
                  </Header.Menu.Item>

                </Header.Menu.Content>
              </Header.Menu.Root>
            </div>

          </Header.Root>

          {children}
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}