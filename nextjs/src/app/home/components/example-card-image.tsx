import { CardTemplate } from "@/_types/card-template";
import Image from "next/image";

export default function ExampleCardImage({ asset }: { asset: CardTemplate }) {
  const svgFilled = asset.fields.forEach((field: any) => {
    asset.svgContent = asset.svgContent.replace(
      `{{${field.name}}}`,
      field.value
    );
  });

  return (
    <Image
      src={`data:image/svg+xml;utf8,${encodeURIComponent(asset.svgContent)}`}
      alt={asset.name}
      fill
      className="object-contain"
    />
  );
}
