import Link from "next/link";
import {
  Search,
  ShoppingCart,
  User as UserIcon,
  Github,
  Box,
  LayoutTemplate,
  Image as ImageIcon,
  Code,
  Globe,
  Menu,
  Edit3,
  Download,
  Clock,
  Plus
} from "lucide-react";

// Shadcn Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

// ----------------------------------------------------------------------
// TYPES & MOCK DATA (Simulando "Meus Assets")
// ----------------------------------------------------------------------

type MyAsset = {
  id: string;
  name: string;
  type: "Cards" | "Templates" | "Icons";
  lastEdited: string;
  gradient: string;
  isDraft?: boolean;
};

// Dados mockados representando o que o usuário já comprou/criou
const myAssets: MyAsset[] = [
  {
    id: "cuid-1",
    name: "Minimalist Profile Card",
    type: "Cards",
    lastEdited: "2 hours ago",
    gradient: "from-blue-600/20 to-cyan-500/20",
  },
  {
    id: "cuid-2",
    name: "Glassmorphism Readme",
    type: "Templates",
    lastEdited: "1 day ago",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: "cuid-4",
    name: "Synthwave Stats Card",
    type: "Cards",
    lastEdited: "3 days ago",
    gradient: "from-indigo-500/20 to-purple-600/20",
    isDraft: true
  },
  {
    id: "cuid-6",
    name: "Ultimate Readme Bundle",
    type: "Templates",
    lastEdited: "1 week ago",
    gradient: "from-red-500/20 to-orange-500/20",
  },
];

export default function CustomizeDashboard() {
  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">

      {/* 1. Header (Mantendo consistência com navegação ativa em "Customizer") */}
      <header className="sticky top-0 left-0 right-0 z-50 bg-[#0B1121]/80 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-6 h-16 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
              <Box className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-100 transition-colors">
              GitCards
            </h1>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800/50">
              <Link href="/ui/marketplace" className="w-full h-full">Marketplace</Link>
            </Button>
            {/* Botão Ativo Visualmente */}
            <Button variant="ghost" className="text-white bg-gray-800/50 hover:bg-gray-800/70">
              Customizer
            </Button>
            <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800/50">Sell Assets</Button>
          </nav>

          <div className="flex items-center gap-3">
            <div className="relative hidden lg:block w-64">
              <Input
                type="text"
                placeholder="Search my library..."
                className="bg-gray-900/50 border-gray-700 text-gray-200 pl-10 rounded-full focus-visible:ring-blue-500"
              />
              <Search className="w-4 h-4 text-gray-500 absolute top-1/2 -translate-y-1/2 left-3.5" />
            </div>

            <Button variant="outline" className="hidden sm:flex items-center gap-2 border-gray-700 bg-transparent text-gray-300 hover:bg-gray-800 hover:text-white rounded-full">
              <UserIcon className="w-4 h-4" />
              <span>My Account</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 py-8">

        {/* Page Title & Actions */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">My Library</h2>
            <p className="text-gray-400">Manage and customize your purchased assets.</p>
          </div>
          <Link href="/ui/marketplace">
            <Button className="bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20">
              <Plus className="w-4 h-4 mr-2" /> Browse New Assets
            </Button>
          </Link>
        </div>

        {/* Filters Tabs */}
        <Tabs defaultValue="all" className="w-full mb-8">
          <TabsList className="bg-gray-900/50 border border-gray-800 p-1 h-auto">
            <TabsTrigger value="all" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400 px-4 py-2">All Assets</TabsTrigger>
            <TabsTrigger value="cards" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400 px-4 py-2">Cards</TabsTrigger>
            <TabsTrigger value="templates" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400 px-4 py-2">Templates</TabsTrigger>
            <TabsTrigger value="drafts" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400 px-4 py-2">Drafts</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Grid de "Meus Assets" */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {/* Create New Card (Placeholder Action) */}
          <button className="group relative h-full min-h-[280px] bg-gray-900/30 border-2 border-dashed border-gray-800 hover:border-blue-500/50 rounded-xl flex flex-col items-center justify-center gap-4 transition-all hover:bg-gray-900/50">
            <div className="w-16 h-16 rounded-full bg-gray-800 group-hover:bg-blue-500/20 flex items-center justify-center transition-colors">
              <Plus className="w-8 h-8 text-gray-500 group-hover:text-blue-500" />
            </div>
            <span className="font-medium text-gray-400 group-hover:text-white">Create from Scratch</span>
          </button>

          {myAssets.map((asset) => (
            <Card key={asset.id} className="bg-gray-900 border-gray-800 hover:border-gray-600 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/10 flex flex-col overflow-hidden group">

              {/* Preview Area */}
              <div className={`w-full h-40 bg-gradient-to-br ${asset.gradient} relative flex items-center justify-center p-6 group-hover:brightness-110 transition-all`}>
                <div className="absolute inset-0 bg-black/10"></div>

                {/* Type Icon */}
                <div className="w-full h-full bg-gray-900/90 rounded-lg shadow-xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative transform group-hover:scale-105 transition-transform duration-500">
                  {asset.type === 'Cards' ? <LayoutTemplate className="text-gray-600 w-8 h-8" /> :
                    asset.type === 'Templates' ? <Code className="text-gray-600 w-8 h-8" /> :
                      <ImageIcon className="text-gray-600 w-8 h-8" />}
                </div>

                {/* Status Badge */}
                {asset.isDraft && (
                  <Badge className="absolute top-3 left-3 bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 border-yellow-500/20 border">
                    Draft
                  </Badge>
                )}

                {/* Hover Overlay Actions */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                  <Link href={`/ui/customize/${asset.id}`}>
                    <Button size="sm" className="bg-white text-black hover:bg-gray-200 font-semibold">
                      <Edit3 className="w-4 h-4 mr-2" /> Open Editor
                    </Button>
                  </Link>
                </div>
              </div>

              <CardContent className="p-4 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors truncate">
                    {asset.name}
                  </h4>
                </div>
                <p className="text-xs text-gray-500 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" /> Edited {asset.lastEdited}
                </p>
              </CardContent>

              <Separator className="bg-gray-800" />

              <CardFooter className="p-3 bg-gray-900/50 flex justify-between">
                <Badge variant="outline" className="border-gray-700 text-gray-400 text-[10px] font-normal">
                  {asset.type}
                </Badge>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400 hover:text-white">
                  <Download className="w-3.5 h-3.5" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#050914] border-t border-gray-800 mt-auto">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">&copy; 2025 GitCards. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-gray-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></Link>
            <Link href="#" className="text-gray-500 hover:text-white transition-colors"><Globe className="w-5 h-5" /></Link>
          </div>
        </div>
      </footer>
    </div>
  );
}