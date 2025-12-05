import { CardTemplate } from "@/_types/card-template";

export default function ExampleCardImage({ asset }: { asset: CardTemplate }) {
  const processedSvg = Object.keys(asset.fields).reduce((svg, key) => {
    return svg.replaceAll(`{{${key}}}`, asset.fields[key]);
  }, asset.svgContent);

  return (
    <div
      className="w-full h-full flex items-center justify-center overflow-hidden rounded-lg [&>svg]:max-w-full [&>svg]:max-h-full"
      dangerouslySetInnerHTML={{ __html: processedSvg }}
      aria-label={asset.name}
    />
  );
}
