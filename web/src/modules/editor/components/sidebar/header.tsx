"use client";

import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export function SidebarHeader() {
  return (
    <div className="p-4 border-b border-border flex items-center justify-between bg-muted/5">
      <Link
        href="/profile"
        className="text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft size={20} />
      </Link>
      <span className="font-semibold text-sm">Configuração</span>
      <div className="w-5" />
    </div>
  );
}
