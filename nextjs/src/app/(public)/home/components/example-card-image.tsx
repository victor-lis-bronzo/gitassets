import { CardTemplateType } from "@schemas/card-template";

type ExampleCardImageType = Pick<CardTemplateType, 'svgContent' | 'name' | 'fields'>;

export default function ExampleCardImage({ asset }: { asset: ExampleCardImageType }) {
  const fields = asset.fields as Record<string, string> || {};
  const processedSvg = Object.keys(fields).reduce((svg, key) => {
    return svg.replaceAll(`{{${key}}}`, fields[key]);
  }, asset.svgContent);

  return (
    <div
      className="w-full h-full flex items-center justify-center overflow-hidden rounded-lg [&>svg]:max-w-full [&>svg]:max-h-full"
      dangerouslySetInnerHTML={{ __html: processedSvg }}
      aria-label={asset.name}
    />
  );
}
