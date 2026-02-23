import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Git Assets - Melhore o seu perfil do GitHub",
  description: "A plataforma ideal para criar e partilhar os seus cartões de perfil do GitHub. Desenvolvido por Victor Lis Bronzo.",
  keywords: ["Git Assets", "GitHub profile", "readme stats", "Victor Lis Bronzo", "portfólio dev"],
  authors: [
    {
      name: "Victor Lis Bronzo",
      url: "https://victorlisbronzo.me",
    },
    {
      name: "Victor Lis Bronzo",
      url: "https://www.linkedin.com/in/victor-lis-bronzo",
    },
    {
      name: "Victor Lis Bronzo",
      url: "https://github.com/victor-lis",
    }
  ],
  creator: "Victor Lis Bronzo",
  publisher: "Victor Lis Bronzo",
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://gitassets.victorlisbronzo.me",
    title: "Git Assets - Melhore o seu perfil do GitHub",
    description: "Plataforma para criar e partilhar assets para o seu GitHub, criada por Victor Lis Bronzo.",
    siteName: "Git Assets",
    images: [
      {
        url: "https://gitassets.victorlisbronzo.me/api/card/cmjhew7bb00032ajvo8q4vzpw",
        width: 1200,
        height: 630,
        alt: "Banner de apresentação do Git Assets",
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Git Assets",
    "applicationCategory": "DeveloperApplication",
    "description": "Plataforma web para criar e gerir assets visuais e cartões para o README do GitHub.",
    "author": {
      "@type": "Person",
      "name": "Victor Lis Bronzo",
      "url": "https://victorlisbronzo.me"
    },
    "url": "https://gitassets.victorlisbronzo.me"
  };

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="BwMFRx5HIdDr14jmnuox7dBtVp7N1JUiG5S-9SclVLw"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}