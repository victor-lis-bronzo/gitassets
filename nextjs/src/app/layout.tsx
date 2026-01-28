import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";
import { Header } from "@/modules/header";
import Link from "next/link";
import { LogIn, Menu, UserCircle2 } from "lucide-react";
import { getServerSession } from "next-auth";
import { Button } from "@/components/ui/button";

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
        className={`${geistSans.variable} ${geistMono.variable} antialiased w-10/12 max-w-7xl mx-auto`}
      >
        <Providers>
          <Header.Root>
            <Header.Logo>
              <span className="text-white">Git</span>
              <span className="text-[#2DDC84]">Cards</span>
            </Header.Logo>

            <Header.Group className="md:flex hidden">
              <Header.Nav>
                <Link href="#" className="hover:text-white transition-colors">
                  Marketplace
                </Link>
                <Link href="#" className="hover:text-white transition-colors">
                  Como Funciona
                </Link>
                <Link href="#" className="hover:text-white transition-colors">
                  Preços
                </Link>
              </Header.Nav>

              <Header.Action.Signed href="/profile">
                <UserCircle2 className="mr-2 size-4.5" />
                <span>Perfil</span>
              </Header.Action.Signed>
              <Header.Action.Unsigned href="/login">
                <LogIn className="mr-2 size-4.5" />
                <span>Entrar</span>
              </Header.Action.Unsigned>
            </Header.Group>
          </Header.Root>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
