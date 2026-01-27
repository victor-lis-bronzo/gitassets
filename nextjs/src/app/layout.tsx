import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";
import { Header } from "@/modules/header";
import Link from "next/link";
import { UserCircle2 } from "lucide-react";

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

export default function RootLayout({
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

            <Header.Action className="flex">
              <UserCircle2 className="mr-2" />
              Entrar
            </Header.Action>
          </Header.Root>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
