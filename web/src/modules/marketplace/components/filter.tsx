import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  CardTemplateCategoryType,
  CardTemplateCategoryIdType,
} from "@gitcards/packages";

interface MarketplaceFilterProps {
  categories: CardTemplateCategoryType[];
  activeCategory?: CardTemplateCategoryIdType;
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
            className="cursor-pointer hover:bg-primary/90 hover:text-background text-sm py-1 px-3"
          >
            Todos
          </Badge>
        </Link>
        {categories.map((category) => (
          <Link key={category.id} href={`/marketplace?category=${category.id}`}>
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
