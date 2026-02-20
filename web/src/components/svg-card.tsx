import { cn } from "@/lib/utils";
import { CardTemplateType, UserCardType } from "@gitassets/packages";

type SvgCardProps = {
  svg: CardTemplateType["svgContent"];
  fields: CardTemplateType["fields"] | UserCardType["data"];
  className?: string;
};

export default function SvgCard({ svg, fields, className }: SvgCardProps) {
  let parsedFields: Record<string, any> = {};

  if (typeof fields === "string") {
    try {
      parsedFields = JSON.parse(fields);
    } catch {
      parsedFields = {};
    }
  } else {
    parsedFields = fields;
  }

  const processedSvg = Object.keys(parsedFields).reduce((accSvg, key) => {
    return accSvg.replaceAll(`{{${key}}}`, parsedFields[key]);
  }, svg);

  return (
    <div
      className={cn("w-full h-full flex items-center justify-center overflow-hidden rounded-lg [&>svg]:max-w-full [&>svg]:max-h-full", className)}
      dangerouslySetInnerHTML={{ __html: processedSvg }}
      // aria-label={cardName}
    />
  );
}
