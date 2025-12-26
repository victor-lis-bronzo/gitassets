import { GetUserCardResponseType } from "@schemas/user-card";
import { CardTemplateWithUserType } from "@schemas/card-template";

type ExampleCardImageProps = {
  asset: CardTemplateWithUserType | GetUserCardResponseType["userCard"];
};

export default function ExampleCardImage({ asset }: ExampleCardImageProps) {
  let svgContent: string;
  let fieldsToPopulate: string | Record<string, any>;
  let cardName: string;

  if ("template" in asset) {
    svgContent = asset.template.svgContent;
    fieldsToPopulate = (asset.data as unknown as Record<string, any>) || {};
    cardName = asset.template.name;
  } else {
    svgContent = asset.svgContent;
    fieldsToPopulate = asset.fields || {};
    cardName = asset.name;
  }

  let parsedFields: Record<string, any> = {};

  if (typeof fieldsToPopulate === "string") {
    try {
      parsedFields = JSON.parse(fieldsToPopulate);
    } catch {
      parsedFields = {};
    }
  } else {
    parsedFields = fieldsToPopulate;
  }

  const processedSvg = Object.keys(parsedFields).reduce((accSvg, key) => {
    return accSvg.replaceAll(`{{${key}}}`, parsedFields[key]);
  }, svgContent);

  return (
    <div
      className="w-full h-full flex items-center justify-center overflow-hidden rounded-lg [&>svg]:max-w-full [&>svg]:max-h-full"
      dangerouslySetInnerHTML={{ __html: processedSvg }}
      aria-label={cardName}
    />
  );
}
