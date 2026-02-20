import { CalendarBlank, BookBookmarkIcon } from "@phosphor-icons/react/dist/ssr";
import { UserCardType, CardTemplateCategoryType } from "@gitassets/packages";

interface CardMetadataProps {
  createdAt: UserCardType["createdAt"];
  categoryName?: CardTemplateCategoryType["name"];
}

export function CardMetadata({ createdAt, categoryName }: CardMetadataProps) {
  return (
    <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
      <div className="flex items-center gap-1.5" title="Data de criação">
        <CalendarBlank size={20} className="text-primary/70" />
        <span className="capitalize text-sm">
          {new Intl.DateTimeFormat("pt-BR", {
            dateStyle: "short",
          }).format(new Date(createdAt))}
        </span>
      </div>

      {categoryName && (
        <div
          className="flex items-center gap-1.5"
          title="Categoria do Template utilizado"
        >
          <BookBookmarkIcon size={20} className="text-primary/70" />
          <span className="capitalize text-sm">{categoryName}</span>
        </div>
      )}
    </div>
  );
}
