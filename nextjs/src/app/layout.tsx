import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";
import { Header } from "@/modules/header"; // Importando seu Compound Component
import Link from "next/link";
import { LogIn, UserCircle2, LayoutGrid, Info, Tags, Menu } from "lucide-react";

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
              <span className="text-[#2DDC84] font-bold text-xl">Cards</span>
            </Header.Logo>

            <div className="hidden md:flex items-center flex-1 justify-end gap-6 lg:gap-0 lg:justify-between">

              <Header.Nav className="lg:mx-auto">
                <Link href="#" className="hover:text-[#2DDC84] transition-colors flex items-center gap-2">
                  Marketplace
                </Link>
                <Link href="#" className="hover:text-[#2DDC84] transition-colors">
                  Como Funciona
                </Link>
                <Link href="#" className="hover:text-[#2DDC84] transition-colors">
                  Preços
                </Link>
              </Header.Nav>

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

            {/* <div className="flex md:hidden"> */}
              <Header.Menu.Root>
                <Header.Menu.Trigger>
                  <Menu className="size-6 text-primary" />
                </Header.Menu.Trigger>

                <Header.Menu.Content>
                  <Header.Menu.Label>Navegação</Header.Menu.Label>

                  <Header.Menu.Item>
                    <Link href="#">
                      <LayoutGrid className="mr-2 size-4" />
                      Marketplace
                    </Link>
                  </Header.Menu.Item>
                  <Header.Menu.Item>
                    <Link href="#">
                      <Info className="mr-2 size-4" />
                      Como Funciona
                    </Link>
                  </Header.Menu.Item>
                  <Header.Menu.Item>
                    <Link href="#">
                      <Tags className="mr-2 size-4" />
                      Preços
                    </Link>
                  </Header.Menu.Item>

                  <Header.Menu.Separator />

                  <Header.Menu.Label>Conta</Header.Menu.Label>
                  <Header.Menu.Item>
                    <Link href="/dashboard">
                      <UserCircle2 className="mr-2 size-4" />
                      Meu Perfil
                    </Link>
                  </Header.Menu.Item>

                  <Header.Menu.Item className="text-[#2DDC84]">
                    <Link href="/login">
                      <LogIn className="mr-2 size-4" />
                      Fazer Login
                    </Link>
                  </Header.Menu.Item>

                </Header.Menu.Content>
              </Header.Menu.Root>
            {/* </div> */}
          </Header.Root>

          {children}
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}