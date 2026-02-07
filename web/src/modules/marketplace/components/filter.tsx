import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface Category {
  id: string;
  name: string;
  // slug?: string; // Assumindo que pode ter slug, ou usa o ID/Name
}

interface MarketplaceFilterProps {
  categories: Category[];
  activeCategory?: string; // ID ou Slug da categoria ativa
  className?: string;
}

export function MarketplaceFilter({
  categories,
  activeCategory,
  className,
}: MarketplaceFilterProps) {
  return (
    <div className={cn("container px-4 md:px-6 mb-8", className)}>
      <div className="flex flex-wrap gap-2">
        <Link href="/marketplace">
          <Badge
            variant={!activeCategory ? "default" : "outline"}
            className="cursor-pointer hover:bg-primary/90 text-sm py-1 px-3"
          >
            Todos
          </Badge>
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/marketplace?category=${category.id}`} // Filtro via URL
          >
            <Badge
              variant={activeCategory === category.id ? "default" : "outline"}
              className="cursor-pointer hover:bg-primary/90 text-sm py-1 px-3"
            >
              {category.name}
            </Badge>
          </Link>
        ))}
      </div>
    </div>
  );
}
