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
    <main className="bg-[#0B1121] text-gray-100 min-h-screen">
      <Header />
      <div className="pt-20">
        {children}
      </div>
      <Footer />
    </main>
  );
}
