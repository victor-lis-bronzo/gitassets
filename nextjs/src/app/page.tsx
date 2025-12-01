import Image from "next/image";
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
  ChevronRight,
  Code,
  Globe,
  CheckCircle2,
  Menu,
} from "lucide-react";

// Imports de componentes Shadcn (assumindo estrutura padrão @/components/ui)
// Se ainda não tiver instalado, instale com: npx shadcn@latest add button badge card input separator select sheet
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getServerSession } from "next-auth";
import { nextAuthOptions } from "./api/auth/[...nextauth]/auth";

// ----------------------------------------------------------------------
// TYPES & MOCK DATA (Alinhados com models/schema.prisma)
// ----------------------------------------------------------------------

// Simulando o tipo gerado pelo Prisma para CardTemplate
// + relações necessárias para a UI (user)
type CardTemplateWithUser = {
  id: string;
  name: string;
  price: number; // Float no Prisma
  visibility: "PRIVATE" | "PUBLIC";
  userId: string;
  user: {
    name: string | null;
  };
  // Campos visuais que não estão no schema, mas são essenciais para o marketplace
  // No futuro, podem vir do campo `fields` (JSON) ou tabelas de métricas
  metadata: {
    rating: number;
    reviews: number;
    category: "Cards" | "Templates" | "Icons";
    gradient: string;
  };
};

const featuredAssets: CardTemplateWithUser[] = [
  {
    id: "cuid-1",
    name: "Minimalist Profile Card",
    price: 10.0,
    visibility: "PUBLIC",
    userId: "user-1",
    user: { name: "GitCards Team" },
    metadata: {
      category: "Cards",
      rating: 4.8,
      reviews: 120,
      gradient: "from-blue-600/20 to-cyan-500/20",
    },
  },
  {
    id: "cuid-2",
    name: "Glassmorphism Readme",
    price: 15.0,
    visibility: "PUBLIC",
    userId: "user-2",
    user: { name: "DesignPro" },
    metadata: {
      category: "Templates",
      rating: 4.9,
      reviews: 85,
      gradient: "from-purple-500/20 to-pink-500/20",
    },
  },
  {
    id: "cuid-3",
    name: "Neobrutalist Pinned Repo",
    price: 12.0,
    visibility: "PUBLIC",
    userId: "user-3",
    user: { name: "PixelArt" },
    metadata: {
      category: "Cards",
      rating: 4.7,
      reviews: 42,
      gradient: "from-yellow-400/20 to-orange-500/20",
    },
  },
  {
    id: "cuid-4",
    name: "Synthwave Stats Card",
    price: 10.0,
    visibility: "PUBLIC",
    userId: "user-1",
    user: { name: "GitCards Team" },
    metadata: {
      category: "Cards",
      rating: 5.0,
      reviews: 210,
      gradient: "from-indigo-500/20 to-purple-600/20",
    },
  },
  {
    id: "cuid-5",
    name: "Dev Logos Icon Pack",
    price: 25.0,
    visibility: "PUBLIC",
    userId: "user-4",
    user: { name: "IconMaster" },
    metadata: {
      category: "Icons",
      rating: 4.6,
      reviews: 30,
      gradient: "from-green-400/20 to-emerald-600/20",
    },
  },
  {
    id: "cuid-6",
    name: "Ultimate Readme Bundle",
    price: 30.0,
    visibility: "PUBLIC",
    userId: "user-2",
    user: { name: "DesignPro" },
    metadata: {
      category: "Templates",
      rating: 4.9,
      reviews: 500,
      gradient: "from-red-500/20 to-orange-500/20",
    },
  },
];

const categories = [
  { name: "All Assets", icon: Box, count: 124 },
  { name: "Profile Cards", icon: LayoutTemplate, count: 45 },
  { name: "Icons & Badges", icon: ImageIcon, count: 32 },
  { name: "Readme Templates", icon: Code, count: 28 },
];

// ----------------------------------------------------------------------
// COMPONENT
// ----------------------------------------------------------------------

export default async function Home() {
  const session = await getServerSession(nextAuthOptions)
  console.log('Session on Home Page:', session);
  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">
      {/* 1. Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B1121]/80 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-6 h-16 flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
              <Box className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-100 transition-colors">
              GitCards
            </h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <Button
              variant="ghost"
              className="text-gray-300 hover:text-white hover:bg-gray-800/50"
            >
              Marketplace
            </Button>
            <Button
              variant="ghost"
              className="text-gray-300 hover:text-white hover:bg-gray-800/50"
            >
              Customizer
            </Button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <div className="relative hidden lg:block w-64">
              <Input
                type="text"
                placeholder="Search assets..."
                className="bg-gray-900/50 border-gray-700 text-gray-200 pl-10 rounded-full focus-visible:ring-blue-500"
              />
              <Search className="w-4 h-4 text-gray-500 absolute top-1/2 -translate-y-1/2 left-3.5" />
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-gray-800 text-gray-400 hover:text-white rounded-full"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-[#0B1121]"></span>
            </Button>

            <Button
              variant="outline"
              className="hidden sm:flex items-center gap-2 border-gray-700 bg-transparent text-gray-300 hover:bg-gray-800 hover:text-white rounded-full"
            >
              <UserIcon className="w-4 h-4" />
              <span>Login</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-gray-400"
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        {/* 2. Hero Section */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

          <div className="container mx-auto px-6 text-center">
            {/* <Badge
              variant="secondary"
              className="mb-8 py-1.5 px-4 bg-blue-500/10 border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-colors uppercase tracking-wider font-semibold"
            >
              <Star className="w-3 h-3 fill-current mr-2" /> New Collection v2.0
              Released
            </Badge> */}

            <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6 tracking-tight">
              Elevate Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                GitHub Profile
              </span>
              <br /> Instantly.
            </h2>

            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Discover, customize, and integrate stunning visual assets directly
              into your repositories. Join 10,000+ developers making their work
              stand out.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-500 text-white rounded-full px-8 py-6 text-base shadow-lg shadow-blue-900/20"
              >
                Explore Assets <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
              {/* <Button
                size="lg"
                variant="outline"
                className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white rounded-full px-8 py-6 text-base"
              >
                <Github className="w-5 h-5 mr-2" /> View on GitHub
              </Button> */}
            </div>

            {/* Abstract Preview Mockup */}
            <div className="mt-16 mx-auto max-w-5xl bg-gray-900/50 border border-gray-800 rounded-xl p-4 backdrop-blur-sm shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 opacity-80">
                <div className="h-32 rounded-lg bg-gray-800/50 border border-gray-700/50 flex items-center justify-center group hover:border-blue-500/30 transition-colors">
                  <div className="w-3/4 h-3 bg-gray-700 rounded-full group-hover:bg-blue-900/40 transition-colors"></div>
                </div>
                <div className="h-32 rounded-lg bg-gray-800/50 border border-gray-700/50 flex flex-col gap-2 p-4 group hover:border-purple-500/30 transition-colors">
                  <div className="w-full h-2 bg-gray-700 rounded-full"></div>
                  <div className="w-2/3 h-2 bg-gray-700 rounded-full"></div>
                  <div className="w-1/2 h-2 bg-gray-700 rounded-full mt-2 group-hover:bg-purple-900/40 transition-colors"></div>
                </div>
                <div className="h-32 rounded-lg bg-gray-800/50 border border-gray-700/50 flex items-center justify-center group hover:border-green-500/30 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/30 group-hover:scale-110 transition-transform"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content: Sidebar + Grid */}
        <section className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">
          {/* 4. Sidebar / Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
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
                    <Badge
                      variant="secondary"
                      className="bg-gray-800 text-gray-500 group-hover:text-gray-300 group-hover:border-gray-700"
                    >
                      {cat.count}
                    </Badge>
                  </Button>
                ))}
              </div>
            </div>

            <Separator className="bg-gray-800" />

            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                Price Range
              </h3>
              <div className="space-y-3">
                {["Free Assets", "Under $10", "Premium ($10+)"].map((label) => (
                  <label
                    key={label}
                    className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white group"
                  >
                    <div className="relative flex items-center">
                      <input
                        type="checkbox"
                        className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-600 bg-gray-900 checked:border-blue-500 checked:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                      <CheckCircle2 className="pointer-events-none absolute w-full h-full text-white opacity-0 peer-checked:opacity-100 p-0.5" />
                    </div>
                    <span className="text-sm group-hover:translate-x-1 transition-transform">
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* 3. Featured Assets (Grid) */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row justify-between items-end mb-6 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Featured Assets
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Hand-picked by our design team
                </p>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  Sort by:
                </span>
                <Select defaultValue="popularity">
                  <SelectTrigger className="w-[180px] bg-gray-900 border-gray-700 text-gray-300 focus:ring-blue-500">
                    <SelectValue placeholder="Sort order" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-gray-700 text-gray-300">
                    <SelectItem value="popularity">Popularity</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-asc">
                      Price: Low to High
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {featuredAssets.map((asset) => (
                <Card
                  key={asset.id}
                  className="bg-gray-900 border-gray-800 hover:border-gray-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/10 flex flex-col overflow-hidden group"
                >
                  {/* Preview Image Area */}
                  <div
                    className={`w-full h-48 bg-gradient-to-br ${asset.metadata.gradient} relative flex items-center justify-center p-6 group-hover:brightness-110 transition-all overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-black/10"></div>
                    {/* Mock UI Element for Preview */}
                    <div className="w-full h-full bg-gray-900/90 rounded-lg shadow-xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative transform group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-500">
                      <ImageIcon className="text-gray-600 w-10 h-10 group-hover:text-gray-400 transition-colors" />
                    </div>
                    <Badge className="absolute top-3 right-3 bg-black/40 backdrop-blur-md hover:bg-black/50 border border-white/10 text-white">
                      {asset.metadata.category}
                    </Badge>
                  </div>

                  <CardContent className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors cursor-pointer truncate pr-2">
                        {asset.name}
                      </h4>
                      {/* <div className="flex items-center gap-1 bg-gray-800 px-1.5 py-0.5 rounded text-xs text-yellow-500 flex-shrink-0">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{asset.metadata.rating}</span>
                      </div> */}
                    </div>

                    <p className="text-xs text-gray-500 mb-4">
                      By {asset.user.name}
                    </p>
                  </CardContent>

                  <CardFooter className="p-5 pt-0 mt-auto flex items-center gap-3 border-t border-gray-800/50 pt-4">
                    <span className="text-lg font-bold text-white">
                      {new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                      }).format(asset.price)}
                    </span>
                    <div className="flex-1"></div>
                    {/* <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
                    >
                      Edit
                    </Button> */}
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20"
                    >
                      Buy
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button
                variant="link"
                className="text-gray-400 hover:text-white uppercase tracking-wide"
              >
                View All Assets
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Footer */}
      <footer className="bg-[#050914] border-t border-gray-800 mt-20">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Box className="w-6 h-6 text-blue-500" />
                <h4 className="text-lg font-bold text-white">GitCards</h4>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                The #1 marketplace for developer assets. Make your repositories
                stand out with professional, reusable components.
              </p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Product</h5>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <Link
                    href="#"
                    className="hover:text-blue-400 transition-colors"
                  >
                    All Assets
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Generators
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Resources</h5>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <Link
                    href="#"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Community
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <Link
                    href="#"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              &copy; 2025 GitCards. All Rights Reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
                aria-label="Website"
              >
                <Globe className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
