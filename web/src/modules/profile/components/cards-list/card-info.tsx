import { UserCardType } from "@gitassets/packages";

interface CardInfoProps {
  name: UserCardType["template"]["name"];
  description: UserCardType["template"]["description"];
}

export function CardInfo({ name, description }: CardInfoProps) {
  return (
    <div className="space-y-1">
      <h3
        className="font-bold text-xl text-primary truncate leading-tight mb-1"
        title={name}
      >
        {name}
      </h3>
      <p className="text-sm text-muted-foreground line-clamp-2">
        {description || "Sem descrição disponível."}
      </p>
    </div>
  );
}
