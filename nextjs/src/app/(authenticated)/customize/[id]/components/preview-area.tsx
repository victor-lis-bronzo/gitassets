// @ts-nocheck
// or
// @ts-ignore
"use client";

import { Box, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMemo } from "react";
import { GetUserCardResponseType } from "@schemas/user-card";
import { toast } from "sonner";

interface PreviewAreaProps {
  card: GetUserCardResponseType["userCard"];
}

export function PreviewArea({ card }: PreviewAreaProps) {
  const generatedSvg = useMemo(() => {
    if (!card?.template.svgContent) return "";

    let svg = card.template.svgContent;
    const data = { ...card.data };

    Object.keys(data).forEach((key) => {
      const value = data[key];
      const regex = new RegExp(`{{${key}}}`, "g");
      svg = svg.replace(regex, String(value));
    });

    return svg;
  }, [card]);

  const handleCopyCode = () => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (apiUrl) {
      const url = `${apiUrl}card/${card.id}`;
      navigator.clipboard.writeText(url);
      toast.success("Card URL copied to clipboard!");
    } else {
      toast.error("Ops, an Error... Please try again later.");
    }
  };

  return (
    <main className="flex-1 bg-[#050914] relative flex flex-col">
      <div className="h-12 border-b border-gray-800 flex items-center justify-between px-4 bg-[#0B1121]/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">
            Preview Mode
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Tabs defaultValue="preview" className="h-8">
            <TabsList className="bg-gray-800 h-8 p-0">
              <TabsTrigger
                value="preview"
                className="h-full px-3 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white"
              >
                <Box className="w-3 h-3 mr-1.5" /> Visual
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div className="flex-1 overflow-auto flex items-center justify-center p-8 relative">
        <div
          className="absolute inset-0 z-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#3b82f6 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        ></div>

        <div className="z-10 shadow-2xl shadow-black/50 rounded-xl transition-all duration-300 hover:shadow-blue-500/10 hover:scale-[1.01]">
          <div dangerouslySetInnerHTML={{ __html: generatedSvg }} />
        </div>
      </div>

      <div className="absolute bottom-6 right-6 flex flex-col gap-2">
        <Button
          size="icon"
          className="rounded-full h-12 w-12 bg-gray-800 hover:bg-gray-700 text-white shadow-lg border border-gray-700"
          onClick={handleCopyCode}
          title="Copy Card URL"
        >
          <Copy className="w-5 h-5" />
        </Button>
      </div>
    </main>
  );
}
