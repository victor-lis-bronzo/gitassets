"use client"
import SvgCard from "@/components/svg-card";
import { useEditor } from "@/modules/editor";
import { CardTemplateType } from "@gitassets/packages";

type LivePreviewWrapperProps = {
  svgContent: CardTemplateType["svgContent"];
  className?: string;
};

export function LivePreviewWrapper({ svgContent, className }: LivePreviewWrapperProps) {
  const { fields } = useEditor();
  return <SvgCard svg={svgContent} fields={fields} className={className} />;
}