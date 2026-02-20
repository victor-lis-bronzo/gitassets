import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  CardTemplateCategoryType,
  CardTemplateCategoryIdType,
} from "@gitassets/packages";

interface MarketplaceFilterProps {
  categories: CardTemplateCategoryType[];
  activeCategory?: CardTemplateCategoryIdType;
  searchQuery?: string; // Nova prop para receber o "q"
  className?: string;
}

export function MarketplaceFilter({
  categories,
  activeCategory,
  searchQuery,
  className,
}: MarketplaceFilterProps) {

  const getHref = (categoryId: string | null) => {
    const params = new URLSearchParams();

    if (categoryId) params.set("category", categoryId);
    if (searchQuery) params.set("q", searchQuery);

    const str = params.toString();
    return str ? `/marketplace?${str}` : "/marketplace";
  };

  return (
    <div className={cn("container px-4 md:px-6 mb-8", className)}>
      <div className="flex flex-wrap gap-2">
        <Link href={getHref(null)}>
          <Badge
            variant={!activeCategory ? "default" : "outline"}
            className="cursor-pointer hover:bg-primary/90 hover:text-background text-sm py-1 px-3"
          >
            Todos
          </Badge>
        </Link>
        {categories.map((category) => (
          <Link key={category.id} href={getHref(category.id)}>
            <Badge
              variant={activeCategory === category.id ? "default" : "outline"}
              className={cn(
                "cursor-pointer text-sm py-1 px-3",
                activeCategory !== category.id &&
                  "hover:bg-primary/90 hover:text-background",
              )}
            >
              {category.name}
            </Badge>
          </Link>
        ))}
      </div>
    </div>
  );
}
