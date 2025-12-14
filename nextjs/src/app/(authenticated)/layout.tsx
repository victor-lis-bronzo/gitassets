"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/modules/layout/header";
import { Footer } from "@/modules/layout/footer";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const customizedLayout = ["/customize/"];
  const isCustomizeEditor = customizedLayout.some((path) => pathname?.startsWith(path));

  if (isCustomizeEditor) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
