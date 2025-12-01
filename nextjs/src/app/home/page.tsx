import { Footer } from "@/modules/layout/footer";
import { Header } from "@/modules/layout/header";
import { Hero } from "./components/hero";
import { Marketplace } from "./components/marketplace";
import { CardTemplateWithUser } from "./types";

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

export default async function Home() {
  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <Hero />
        <Marketplace assets={featuredAssets} />
      </main>
      <Footer />
    </div>
  );
}
