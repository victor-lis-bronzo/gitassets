"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Copy,
  Save,
  RefreshCcw,
  Code,
  Box,
  Share2,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useGetUserCard from "@/hooks/react-query/user-card/get-one";
import useUpdateUserCard from "@/hooks/react-query/user-card/update";
import { GetUserCardResponseType } from "@schemas/user-card";
import { useParams } from "next/navigation";

export default function CustomizePage() {
  const params = useParams<{ id: string }>();
  
  const {
    data: userCard,
    isLoading,
    isError,
  } = useGetUserCard({ id: params.id });
  const { mutate: updateUser, isPending: isUpdating } = useUpdateUserCard(
    params.id
  );

  const [formData, setFormData] = useState<Record<string, any>>({});
  const [generatedSvg, setGeneratedSvg] = useState<string>("");

  const template = userCard?.template;

  const fieldsAsArray = useMemo(() => {
    if (!template?.fields) return [];
    if (Array.isArray(template.fields)) return template.fields;
    if (typeof template.fields === 'object' && template.fields !== null) {
      return [template.fields];
    }
    return [];
  }, [template]);

  // Initialize form data when userCard is loaded
  useEffect(() => {
    if (userCard) {
      const initialData: Record<string, any> = {};
      fieldsAsArray.forEach((field: any) => {
        // Prioritize userCard.data, then template's defaultValue
        initialData[field.key] =
          userCard.data[field.key] ?? field.defaultValue;
      });
      setFormData(initialData);
    }
  }, [userCard, fieldsAsArray]);

  // SVG Render Logic
  useEffect(() => {
    if (!template) return;

    let svg = template.svgContent;
    Object.keys(formData).forEach((key) => {
      const value = formData[key];
      const regex = new RegExp(`{{${key}}}`, "g");
      svg = svg.replace(regex, String(value));
    });

    setGeneratedSvg(svg);
  }, [formData, template]);

  const handleInputChange = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };
  
  const handleSaveChanges = () => {
    updateUser({ data: formData });
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedSvg);
    alert("SVG code copied to clipboard!");
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError || !userCard || !template) {
    return <div>Error loading card.</div>;
  }

  return (
    <div className="h-screen flex flex-col bg-[#0B1121] text-gray-100 overflow-hidden font-sans">
      <header className="h-14 border-b border-gray-800 bg-[#0B1121] flex items-center justify-between px-4 lg:px-6 shrink-0 z-10">
        <div className="flex items-center gap-4">
          <Link href="/ui/marketplace">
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
            onClick={handleSaveChanges}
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

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-full lg:w-[400px] border-r border-gray-800 bg-[#0F1629] flex flex-col shrink-0 z-10 shadow-xl">
          <div className="p-4 border-b border-gray-800 bg-[#0F1629]">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" /> Configuration
            </h3>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              {fieldsAsArray.map((field: any) => (
                <div key={field.key} className="space-y-2">
                  <div className="flex justify-between">
                    <Label
                      htmlFor={field.key}
                      className="text-gray-300 text-sm font-medium"
                    >
                      {field.label}
                    </Label>
                    {field.type === "color" && (
                      <span className="text-xs text-gray-500 font-mono uppercase">
                        {formData[field.key]}
                      </span>
                    )}
                  </div>

                  {(field.type === "text" || field.type === "number") && (
                    <Input
                      id={field.key}
                      type={field.type}
                      value={formData[field.key] || ""}
                      onChange={(e) =>
                        handleInputChange(field.key, e.target.value)
                      }
                      placeholder={field.placeholder}
                      className="bg-gray-900 border-gray-700 text-white focus-visible:ring-blue-500"
                    />
                  )}

                  {field.type === "color" && (
                    <div className="flex gap-2">
                      <div className="relative w-10 h-10 rounded-md overflow-hidden border border-gray-700 shadow-sm shrink-0">
                        <input
                          type="color"
                          value={formData[field.key] || "#000000"}
                          onChange={(e) =>
                            handleInputChange(field.key, e.target.value)
                          }
                          className="absolute -top-2 -left-2 w-16 h-16 p-0 border-0 cursor-pointer"
                        />
                      </div>
                      <Input
                        type="text"
                        value={formData[field.key] || ""}
                        onChange={(e) =>
                          handleInputChange(field.key, e.target.value)
                        }
                        className="bg-gray-900 border-gray-700 text-white font-mono flex-1 focus-visible:ring-blue-500"
                      />
                    </div>
                  )}

                  {field.type === "select" && field.options && (
                    <Select
                      value={formData[field.key]}
                      onValueChange={(val) => handleInputChange(field.key, val)}
                    >
                      <SelectTrigger className="bg-gray-900 border-gray-700 text-white w-full">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-gray-700 text-gray-300">
                        {field.options.map((opt: any) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}

                  {field.description && (
                    <p className="text-xs text-gray-500">
                      {field.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-gray-800 bg-[#0F1629]">
            <Button
              variant="secondary"
              className="w-full bg-gray-800 text-gray-300 hover:bg-gray-700"
              onClick={() => {
                const initialData: Record<string, any> = {};
                fieldsAsArray.forEach((field: any) => {
                  initialData[field.key] = field.defaultValue;
                });
                setFormData(initialData);
              }}
            >
              <RefreshCcw className="w-4 h-4 mr-2" /> Reset to Defaults
            </Button>
          </div>
        </aside>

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
                  <TabsTrigger
                    value="code"
                    className="h-full px-3 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                  >
                    <Code className="w-3 h-3 mr-1.5" /> Source
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>

          <div className="flex-1 overflow-auto flex items-center justify-center p-8 relative">
            <div
              className="absolute inset-0 z-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(#3b82f6 1px, transparent 1px)",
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
              title="Copy Code"
            >
              <Copy className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              className="rounded-full h-12 w-12 bg-gray-800 hover:bg-gray-700 text-white shadow-lg border border-gray-700"
              title="Share"
            >
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
