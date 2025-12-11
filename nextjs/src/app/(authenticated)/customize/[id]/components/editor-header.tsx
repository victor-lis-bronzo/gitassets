import Link from "next/link";
import { ArrowLeft, Download, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CardTemplateType } from "@schemas/card-template";

interface EditorHeaderProps {
  template: CardTemplateType;
  onSaveChanges: () => void;
  isUpdating: boolean;
}

export function EditorHeader({ template, onSaveChanges, isUpdating }: EditorHeaderProps) {
  return (
    <header className="h-14 border-b border-gray-800 bg-[#0B1121] flex items-center justify-between px-4 lg:px-6 shrink-0 z-10">
      <div className="flex items-center gap-4">
        <Link href="/customize">
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
        </Link>
        <Separator orientation="vertical" className="h-6 bg-gray-700" />
        <div className="flex items-center gap-2">
          <span className="font-semibold text-white">{template.name}</span>
          <Badge
            variant="secondary"
            className="bg-blue-900/30 text-blue-400 border-blue-900/50 text-xs"
          >
            Template
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-500 mr-2 hidden sm:block">
          Price:{" "}
          <span className="text-white font-medium">
            $ {template.creditCost.toFixed(2)}
          </span>
        </span>
        <Button
          size="sm"
          variant="outline"
          className="border-gray-700 text-gray-300 hover:bg-gray-800 hidden sm:flex"
          onClick={onSaveChanges}
          disabled={isUpdating}
        >
          <Save className="w-4 h-4 mr-2" />
          {isUpdating ? "Saving..." : "Save Draft"}
        </Button>
        <Button
          size="sm"
          className="bg-blue-600 hover:bg-blue-500 text-white"
        >
          <Download className="w-4 h-4 mr-2" /> Export
        </Button>
      </div>
    </header>
  );
}
