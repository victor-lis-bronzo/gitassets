import Link from "next/link";
import {
  Search,
  ShoppingCart,
  User as UserIcon,
  Github,
  LayoutTemplate,
  Image as ImageIcon,
  Box,
  Filter,
  Star,
  Code,
  Globe,
  CheckCircle2,
  Menu,
  SlidersHorizontal,
  ArrowLeft,
  ArrowRight
} from "lucide-react";

// Componentes Shadcn
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ----------------------------------------------------------------------
// TYPES & MOCK DATA
// ----------------------------------------------------------------------

// Tipo alinhado com o Prisma Schema + metadados de UI
type CardTemplateWithUser = {
  id: string;
  name: string;
  price: number;
  visibility: "PRIVATE" | "PUBLIC";
  svgContent: string;
  fields: any | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  user: {
    name: string | null;
  };
  _ui: {
    rating: number;
    reviews: number;
    category: "Cards" | "Templates" | "Icons";
    gradient: string;
  };
};

// Expandindo os dados para preencher a tela de marketplace
const allAssets: CardTemplateWithUser[] = [
  {
    id: "cuid-1",
    name: "Minimalist Profile Card",
    price: 10.00,
    visibility: "PUBLIC",
    svgContent: "...",
    fields: {},
    userId: "user-1",
    createdAt: new Date(),
    updatedAt: new Date(),
    user: { name: "GitCards Team" },
    _ui: { category: "Cards", rating: 4.8, reviews: 120, gradient: "from-blue-600/20 to-cyan-500/20" },
  },
  {
    id: "cuid-2",
    name: "Glassmorphism Readme",
    price: 15.00,
    visibility: "PUBLIC",
    svgContent: "...",
    fields: {},
    userId: "user-2",
    createdAt: new Date(),
    updatedAt: new Date(),
    user: { name: "DesignPro" },
    _ui: { category: "Templates", rating: 4.9, reviews: 85, gradient: "from-purple-500/20 to-pink-500/20" },
  },
  {
    id: "cuid-3",
    name: "Neobrutalist Pinned Repo",
    price: 12.00,
    visibility: "PUBLIC",
    svgContent: "...",
    fields: {},
    userId: "user-3",
    createdAt: new Date(),
    updatedAt: new Date(),
    user: { name: "PixelArt" },
    _ui: { category: "Cards", rating: 4.7, reviews: 42, gradient: "from-yellow-400/20 to-orange-500/20" },
  },
  {
    id: "cuid-4",
    name: "Synthwave Stats Card",
    price: 10.00,
    visibility: "PUBLIC",
    svgContent: "...",
    fields: {},
    userId: "user-1",
    createdAt: new Date(),
    updatedAt: new Date(),
    user: { name: "GitCards Team" },
    _ui: { category: "Cards", rating: 5.0, reviews: 210, gradient: "from-indigo-500/20 to-purple-600/20" },
  },
  {
    id: "cuid-5",
    name: "Dev Logos Icon Pack",
    price: 25.00,
    visibility: "PUBLIC",
    svgContent: "...",
    fields: {},
    userId: "user-4",
    createdAt: new Date(),
    updatedAt: new Date(),
    user: { name: "IconMaster" },
    _ui: { category: "Icons", rating: 4.6, reviews: 30, gradient: "from-green-400/20 to-emerald-600/20" },
  },
  {
    id: "cuid-6",
    name: "Ultimate Readme Bundle",
    price: 30.00,
    visibility: "PUBLIC",
    svgContent: "...",
    fields: {},
    userId: "user-2",
    createdAt: new Date(),
    updatedAt: new Date(),
    user: { name: "DesignPro" },
    _ui: { category: "Templates", rating: 4.9, reviews: 500, gradient: "from-red-500/20 to-orange-500/20" },
  },
  // ... mais itens simulados para preencher a grid
  {
    id: "cuid-7",
    name: "Cyberpunk Banner",
    price: 8.00,
    visibility: "PUBLIC",
    svgContent: "...",
    fields: {},
    userId: "user-5",
    createdAt: new Date(),
    updatedAt: new Date(),
    user: { name: "NeonDev" },
    _ui: { category: "Cards", rating: 4.5, reviews: 15, gradient: "from-pink-600/20 to-rose-500/20" },
  },
  {
    id: "cuid-8",
    name: "Clean Social Icons",
    price: 5.00,
    visibility: "PUBLIC",
    svgContent: "...",
    fields: {},
    userId: "user-1",
    createdAt: new Date(),
    updatedAt: new Date(),
    user: { name: "GitCards Team" },
    _ui: { category: "Icons", rating: 4.8, reviews: 200, gradient: "from-gray-600/20 to-slate-500/20" },
  },
];

const categories = [
  { name: "All Assets", icon: Box, count: 124 },
  { name: "Profile Cards", icon: LayoutTemplate, count: 45 },
  { name: "Icons & Badges", icon: ImageIcon, count: 32 },
  { name: "Readme Templates", icon: Code, count: 28 },
];

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">

      {/* 1. Header (Reutilizado da Home) */}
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
            <Button variant="ghost" className="text-white bg-gray-800/50">Marketplace</Button>
            <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800/50">Customizer</Button>
            {/* <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800/50">Sell Assets</Button> */}
          </nav>

          <div className="flex items-center gap-3">
            <div className="relative hidden lg:block w-64">
              <Input
                type="text"
                placeholder="Search assets..."
                className="bg-gray-900/50 border-gray-700 text-gray-200 pl-10 rounded-full focus-visible:ring-blue-500"
              />
              <Search className="w-4 h-4 text-gray-500 absolute top-1/2 -translate-y-1/2 left-3.5" />
            </div>

            <Button variant="ghost" size="icon" className="relative hover:bg-gray-800 text-gray-400 hover:text-white rounded-full">
              <ShoppingCart className="w-5 h-5" />
            </Button>

            <Button variant="outline" className="hidden sm:flex items-center gap-2 border-gray-700 bg-transparent text-gray-300 hover:bg-gray-800 hover:text-white rounded-full">
              <UserIcon className="w-4 h-4" />
              <span>Login</span>
            </Button>

            <Button variant="ghost" size="icon" className="md:hidden text-gray-400">
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Page Header Simplificado */}
        <div className="bg-[#0B1121] border-b border-gray-800">
          <div className="container mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-3xl font-bold text-white">Marketplace</h2>
                <p className="text-gray-400 mt-1">Browse 120+ high-quality assets for your developer profile</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800 hidden md:flex">
                  <SlidersHorizontal className="w-4 h-4 mr-2" /> Filters
                </Button>
              </div>
            </div>
          </div>
        </div>

        <section className="container mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8">

          {/* Sidebar (Filtros) */}
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-8 hidden lg:block">
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4" /> Categories
              </h3>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <Button
                    key={cat.name}
                    variant="ghost"
                    className="w-full justify-between text-gray-400 hover:text-white hover:bg-gray-800/50 h-auto py-2.5 px-3 rounded-lg group font-normal"
                  >
                    <div className="flex items-center gap-3">
                      <cat.icon className="w-4 h-4 group-hover:text-blue-400 transition-colors" />
                      <span>{cat.name}</span>
                    </div>
                    <Badge variant="secondary" className="bg-gray-800 text-gray-500 group-hover:text-gray-300 group-hover:border-gray-700">
                      {cat.count}
                    </Badge>
                  </Button>
                ))}
              </div>
            </div>

            <Separator className="bg-gray-800" />

            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Price Range</h3>
              <div className="space-y-3">
                {["Free Assets", "Under $10", "Premium ($10+)"].map((label) => (
                  <label key={label} className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white group">
                    <div className="relative flex items-center">
                      <input type="checkbox" className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-600 bg-gray-900 checked:border-blue-500 checked:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                      <CheckCircle2 className="pointer-events-none absolute w-full h-full text-white opacity-0 peer-checked:opacity-100 p-0.5" />
                    </div>
                    <span className="text-sm group-hover:translate-x-1 transition-transform">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Grid de Produtos */}
          <div className="flex-1">
            {/* Mobile Filters & Sort */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-400 text-sm">Showing 8 of 124 assets</span>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 whitespace-nowrap hidden sm:inline">Sort by:</span>
                <Select defaultValue="popularity">
                  <SelectTrigger className="w-[160px] bg-gray-900 border-gray-700 text-gray-300 focus:ring-blue-500 h-9">
                    <SelectValue placeholder="Sort order" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-gray-700 text-gray-300">
                    <SelectItem value="popularity">Popularity</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {allAssets.map((asset) => (
                <Card key={asset.id} className="bg-gray-900 border-gray-800 hover:border-gray-600 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/10 flex flex-col overflow-hidden group">
                  <div className={`w-full h-44 bg-gradient-to-br ${asset._ui.gradient} relative flex items-center justify-center p-6 group-hover:brightness-110 transition-all overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="w-full h-full bg-gray-900/90 rounded-lg shadow-xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative transform group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-500">
                      <ImageIcon className="text-gray-600 w-10 h-10 group-hover:text-gray-400 transition-colors" />
                    </div>
                    <Badge className="absolute top-3 right-3 bg-black/40 backdrop-blur-md hover:bg-black/50 border border-white/10 text-white">
                      {asset._ui.category}
                    </Badge>
                  </div>

                  <CardContent className="p-4 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors cursor-pointer truncate pr-2">
                        {asset.name}
                      </h4>
                      {/* <div className="flex items-center gap-1 bg-gray-800 px-1.5 py-0.5 rounded text-[10px] text-yellow-500 flex-shrink-0">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{asset._ui.rating}</span>
                      </div> */}
                    </div>

                    <p className="text-xs text-gray-500">
                      By {asset.user.name}
                    </p>
                  </CardContent>

                  <CardFooter className="p-4 pt-0 mt-auto flex items-center gap-3 border-t border-gray-800/50 pt-3">
                    <span className="text-base font-bold text-white">
                      {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(asset.price)}
                    </span>
                    <div className="flex-1"></div>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20 h-8 text-xs px-4">
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            {/* Paginação */}
            <div className="mt-12 flex justify-center items-center gap-2">
              <Button variant="outline" size="icon" className="border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800">
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="border-blue-600 text-blue-400 bg-blue-600/10 hover:bg-blue-600/20">1</Button>
              <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-gray-800">2</Button>
              <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-gray-800">3</Button>
              <span className="text-gray-600">...</span>
              <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-gray-800">12</Button>
              <Button variant="outline" size="icon" className="border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800">
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer (Reutilizado) */}
      <footer className="bg-[#050914] border-t border-gray-800 mt-auto">
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">&copy; 2025 GitCards. All Rights Reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="text-gray-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></Link>
              <Link href="#" className="text-gray-500 hover:text-white transition-colors"><Globe className="w-5 h-5" /></Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}