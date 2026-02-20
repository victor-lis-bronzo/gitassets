"use client"
import SvgCard from "@/components/svg-card";
import { useEditor } from "@/modules/editor";
import { CardTemplateType } from "@gitassets/packages";

type LivePreviewWrapperProps = {
  svgContent: CardTemplateType["svgContent"];
};

export function LivePreviewWrapper({ svgContent }: LivePreviewWrapperProps) {
  const { fields } = useEditor();
  return <SvgCard svg={svgContent} fields={fields} />;
}