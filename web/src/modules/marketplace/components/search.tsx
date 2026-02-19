"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface MarketplaceSearchProps {
  className?: string;
}

export function MarketplaceSearch({ className }: MarketplaceSearchProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
    
    if (term) {
      params.set("q", term);
    } else {
      params.delete("q");
    }

    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className={cn("container px-4 md:px-6 mb-6", className)}>
      <div className="relative max-w-sm">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Buscar template..."
          onChange={(e) => {
            const value = e.target.value;
            setTimeout(() => handleSearch(value), 300);
          }}
          defaultValue={searchParams.get("q")?.toString()}
          className="pl-8.5 bg-background placeholder:text-muted-foreground text-white"
        />
      </div>
    </div>
  );
}