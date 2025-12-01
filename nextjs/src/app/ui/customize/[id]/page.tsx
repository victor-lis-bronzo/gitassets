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
  Share2
} from "lucide-react";

// Shadcn Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ----------------------------------------------------------------------
// TYPES & MOCK DATA (Simulando o Banco de Dados)
// ----------------------------------------------------------------------

// Tipo para a definição dos campos no JSON
type FieldDefinition = {
  key: string;
  label: string;
  type: "text" | "number" | "color" | "select" | "boolean";
  placeholder?: string;
  defaultValue?: string | number | boolean;
  options?: { label: string; value: string }[]; // Para selects
  description?: string;
};

// Mock do CardTemplate vindo do DB
const mockTemplate = {
  id: "cuid-1",
  name: "Minimalist Profile Card",
  price: 10.00,
  visibility: "PUBLIC",
  userId: "user-1",
  // O SVG tem variáveis no formato {{chave}}
  svgContent: `
    <svg width="480" height="200" viewBox="0 0 480 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="480" height="200" rx="12" fill="{{backgroundColor}}" />
      <circle cx="60" cy="60" r="30" fill="{{accentColor}}" fill-opacity="0.2" />
      <circle cx="60" cy="60" r="20" fill="{{accentColor}}" />
      <text x="110" y="55" fill="{{textColor}}" font-family="sans-serif" font-weight="bold" font-size="24">{{name}}</text>
      <text x="110" y="80" fill="{{textColor}}" fill-opacity="0.7" font-family="sans-serif" font-size="14">@{{username}}</text>
      
      <rect x="40" y="120" width="120" height="40" rx="8" fill="white" fill-opacity="0.05" />
      <text x="100" y="145" text-anchor="middle" fill="{{textColor}}" font-family="sans-serif" font-size="16" font-weight="bold">Top 1%</text>
      <text x="100" y="132" text-anchor="middle" fill="{{textColor}}" fill-opacity="0.5" font-family="sans-serif" font-size="10">RANK</text>

      <rect x="180" y="120" width="120" height="40" rx="8" fill="white" fill-opacity="0.05" />
      <text x="240" y="145" text-anchor="middle" fill="{{textColor}}" font-family="sans-serif" font-size="16" font-weight="bold">Javascript</text>
      <text x="240" y="132" text-anchor="middle" fill="{{textColor}}" fill-opacity="0.5" font-family="sans-serif" font-size="10">MAIN LANG</text>
    </svg>
  `,
  // Definição dinâmica dos campos
  fields: [
    {
      key: "name",
      label: "Display Name",
      type: "text",
      placeholder: "e.g. John Doe",
      defaultValue: "John Doe"
    },
    {
      key: "username",
      label: "GitHub Username",
      type: "text",
      placeholder: "e.g. johndoe",
      defaultValue: "johndoe"
    },
    {
      key: "backgroundColor",
      label: "Background Color",
      type: "color",
      defaultValue: "#1e293b"
    },
    {
      key: "accentColor",
      label: "Accent Color",
      type: "color",
      defaultValue: "#3b82f6"
    },
    {
      key: "textColor",
      label: "Text Color",
      type: "color",
      defaultValue: "#ffffff"
    },
    {
      key: "theme",
      label: "Preset Theme",
      type: "select",
      defaultValue: "dark",
      options: [
        { label: "Dark Mode", value: "dark" },
        { label: "Light Mode", value: "light" },
        { label: "Dracula", value: "dracula" }
      ]
    }
  ] as FieldDefinition[],
  updatedAt: new Date(),
};

export default function CustomizePage({ params }: { params: { id: string } }) {
  // State para armazenar os valores do formulário
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [generatedSvg, setGeneratedSvg] = useState<string>("");

  // Inicializa o form com os valores default
  useEffect(() => {
    const initialData: Record<string, any> = {};
    mockTemplate.fields.forEach(field => {
      initialData[field.key] = field.defaultValue;
    });
    setFormData(initialData);
  }, []);

  // Lógica de Renderização do SVG (Substituição de strings)
  useEffect(() => {
    let svg = mockTemplate.svgContent;

    // Substitui cada {{key}} pelo valor correspondente no formData
    Object.keys(formData).forEach(key => {
      const value = formData[key];
      // Regex global para substituir todas as ocorrências
      const regex = new RegExp(`{{${key}}}`, "g");
      svg = svg.replace(regex, String(value));
    });

    setGeneratedSvg(svg);
  }, [formData]);

  const handleInputChange = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedSvg);
    // Aqui adicionaria um toast notification
    alert("SVG code copied to clipboard!");
  };

  return (
    <div className="h-screen flex flex-col bg-[#0B1121] text-gray-100 overflow-hidden font-sans">

      {/* 1. Top Header */}
      <header className="h-14 border-b border-gray-800 bg-[#0B1121] flex items-center justify-between px-4 lg:px-6 shrink-0 z-10">
        <div className="flex items-center gap-4">
          <Link href="/ui/marketplace">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
          </Link>
          <Separator orientation="vertical" className="h-6 bg-gray-700" />
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">{mockTemplate.name}</span>
            <Badge variant="secondary" className="bg-blue-900/30 text-blue-400 border-blue-900/50 text-xs">
              Template
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 mr-2 hidden sm:block">
            Price: <span className="text-white font-medium">$ {mockTemplate.price.toFixed(2)}</span>
          </span>
          <Button size="sm" variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 hidden sm:flex">
            <Save className="w-4 h-4 mr-2" /> Save Draft
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-500 text-white">
            <Download className="w-4 h-4 mr-2" /> Export
          </Button>
        </div>
      </header>

      {/* 2. Main Editor Area (Split Layout) */}
      <div className="flex-1 flex overflow-hidden">

        {/* LEFT COLUMN: Sidebar Inputs (Baseado no Model Fields) */}
        <aside className="w-full lg:w-[400px] border-r border-gray-800 bg-[#0F1629] flex flex-col shrink-0 z-10 shadow-xl">
          <div className="p-4 border-b border-gray-800 bg-[#0F1629]">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" /> Configuration
            </h3>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              {mockTemplate.fields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor={field.key} className="text-gray-300 text-sm font-medium">
                      {field.label}
                    </Label>
                    {field.type === "color" && (
                      <span className="text-xs text-gray-500 font-mono uppercase">
                        {formData[field.key]}
                      </span>
                    )}
                  </div>

                  {/* Renderização Condicional baseada no Tipo do Campo */}

                  {/* TIPO: TEXT / NUMBER */}
                  {(field.type === "text" || field.type === "number") && (
                    <Input
                      id={field.key}
                      type={field.type}
                      value={formData[field.key] || ""}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className="bg-gray-900 border-gray-700 text-white focus-visible:ring-blue-500"
                    />
                  )}

                  {/* TIPO: COLOR */}
                  {field.type === "color" && (
                    <div className="flex gap-2">
                      <div className="relative w-10 h-10 rounded-md overflow-hidden border border-gray-700 shadow-sm shrink-0">
                        <input
                          type="color"
                          value={formData[field.key] || "#000000"}
                          onChange={(e) => handleInputChange(field.key, e.target.value)}
                          className="absolute -top-2 -left-2 w-16 h-16 p-0 border-0 cursor-pointer"
                        />
                      </div>
                      <Input
                        type="text"
                        value={formData[field.key] || ""}
                        onChange={(e) => handleInputChange(field.key, e.target.value)}
                        className="bg-gray-900 border-gray-700 text-white font-mono flex-1 focus-visible:ring-blue-500"
                      />
                    </div>
                  )}

                  {/* TIPO: SELECT */}
                  {field.type === "select" && field.options && (
                    <Select
                      value={formData[field.key]}
                      onValueChange={(val) => handleInputChange(field.key, val)}
                    >
                      <SelectTrigger className="bg-gray-900 border-gray-700 text-white w-full">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-gray-700 text-gray-300">
                        {field.options.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}

                  {field.description && (
                    <p className="text-xs text-gray-500">{field.description}</p>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-gray-800 bg-[#0F1629]">
            <Button
              variant="secondary"
              className="w-full bg-gray-800 text-gray-300 hover:bg-gray-700"
              onClick={() => setFormData({})} // Reset logic (simplified)
            >
              <RefreshCcw className="w-4 h-4 mr-2" /> Reset to Defaults
            </Button>
          </div>
        </aside>

        {/* RIGHT COLUMN: Preview / Canvas */}
        <main className="flex-1 bg-[#050914] relative flex flex-col">
          {/* Toolbar do Canvas */}
          <div className="h-12 border-b border-gray-800 flex items-center justify-between px-4 bg-[#0B1121]/50 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Preview Mode</span>
            </div>
            <div className="flex items-center gap-2">
              <Tabs defaultValue="preview" className="h-8">
                <TabsList className="bg-gray-800 h-8 p-0">
                  <TabsTrigger value="preview" className="h-full px-3 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                    <Box className="w-3 h-3 mr-1.5" /> Visual
                  </TabsTrigger>
                  <TabsTrigger value="code" className="h-full px-3 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                    <Code className="w-3 h-3 mr-1.5" /> Source
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>

          {/* Área de Visualização */}
          <div className="flex-1 overflow-auto flex items-center justify-center p-8 relative">

            {/* Grid Background para dar sensação de Canvas/Transparência */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#3b82f6 1px, transparent 1px)",
                backgroundSize: "24px 24px"
              }}>
            </div>

            {/* O Card Renderizado */}
            <div className="z-10 shadow-2xl shadow-black/50 rounded-xl transition-all duration-300 hover:shadow-blue-500/10 hover:scale-[1.01]">
              {/* Injetamos o SVG como HTML perigoso (necessário para renderizar string SVG) */}
              <div dangerouslySetInnerHTML={{ __html: generatedSvg }} />
            </div>

          </div>

          {/* Floating Action Bar (Bottom Right) */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <Button size="icon" className="rounded-full h-12 w-12 bg-gray-800 hover:bg-gray-700 text-white shadow-lg border border-gray-700" onClick={handleCopyCode} title="Copy Code">
              <Copy className="w-5 h-5" />
            </Button>
            <Button size="icon" className="rounded-full h-12 w-12 bg-gray-800 hover:bg-gray-700 text-white shadow-lg border border-gray-700" title="Share">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}

function SlidersHorizontal({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="4" x2="20" y1="21" y2="21" />
      <line x1="4" x2="20" y1="3" y2="3" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <circle cx="8" cy="12" r="2" />
      <circle cx="16" cy="3" r="2" />
      <circle cx="12" cy="21" r="2" />
    </svg>
  )
}