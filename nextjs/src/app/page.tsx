import Image from "next/image";
import {
  Search,
  ShoppingCart,
  User,
  Github,
  LayoutTemplate,
  Image as ImageIcon,
  Box,
  Filter,
  Star,
  ChevronRight,
  Code,
  Globe,
} from "lucide-react";

// Mock data for assets with more details suitable for a marketplace
const featuredAssets = [
  {
    id: 1,
    name: "Minimalist Profile Card",
    category: "Cards",
    price: "10.00",
    rating: 4.8,
    reviews: 120,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    name: "Glassmorphism Readme",
    category: "Templates",
    price: "15.00",
    rating: 4.9,
    reviews: 85,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    name: "Neobrutalist Pinned Repo",
    category: "Cards",
    price: "12.00",
    rating: 4.7,
    reviews: 42,
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    id: 4,
    name: "Synthwave Stats Card",
    category: "Cards",
    price: "10.00",
    rating: 5.0,
    reviews: 210,
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    id: 5,
    name: "Dev Logos Icon Pack",
    category: "Icons",
    price: "25.00",
    rating: 4.6,
    reviews: 30,
    gradient: "from-green-400 to-emerald-600",
  },
  {
    id: 6,
    name: "Ultimate Readme Bundle",
    category: "Templates",
    price: "30.00",
    rating: 4.9,
    reviews: 500,
    gradient: "from-red-500 to-orange-500",
  },
];

const categories = [
  { name: "All Assets", icon: Box, count: 124 },
  { name: "Profile Cards", icon: LayoutTemplate, count: 45 },
  { name: "Icons & Badges", icon: ImageIcon, count: 32 },
  { name: "Readme Templates", icon: Code, count: 28 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30">
      {/* 1. Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B1121]/80 backdrop-blur-md border-b border-gray-800 transition-all duration-300">
        <div className="container mx-auto px-6 h-16 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
              <Box className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-100 transition-colors">
              GitCards
            </h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a
              href="#"
              className="text-gray-300 hover:text-white hover:bg-gray-800/50 px-3 py-2 rounded-md transition-all"
            >
              Marketplace
            </a>
            <a
              href="#"
              className="text-gray-300 hover:text-white hover:bg-gray-800/50 px-3 py-2 rounded-md transition-all"
            >
              Customizer
            </a>
            <a
              href="#"
              className="text-gray-300 hover:text-white hover:bg-gray-800/50 px-3 py-2 rounded-md transition-all"
            >
              Sell Assets
            </a>
          </nav>

          {/* Actions (Search, Auth, Cart) */}
          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <input
                type="text"
                placeholder="Search assets..."
                className="bg-gray-900/50 border border-gray-700 rounded-full py-2 px-4 pl-10 w-64 text-sm text-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-gray-600"
              />
              <Search className="w-4 h-4 text-gray-500 absolute top-1/2 -translate-y-1/2 left-3.5" />
            </div>

            <button className="relative hover:bg-gray-800 p-2 rounded-full transition-colors group">
              <ShoppingCart className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-[#0B1121]"></span>
            </button>

            <button className="flex items-center gap-2 hover:bg-gray-800 py-1.5 px-3 rounded-full transition-colors border border-gray-800 hover:border-gray-700">
              <User className="w-5 h-5 text-gray-400" />
              <span className="text-sm font-medium hidden sm:block text-gray-300">
                Login
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* 2. Hero Section */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          {/* Background Glow Effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

          <div className="container mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-8 uppercase tracking-wider animate-fade-in-up">
              <Star className="w-3 h-3 fill-current" /> New Collection v2.0
              Released
            </div>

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
              <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-8 rounded-full transition-all hover:scale-105 shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2">
                Explore Assets <ChevronRight className="w-4 h-4" />
              </button>
              {/* <button className="bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold py-3.5 px-8 rounded-full transition-all border border-gray-700 flex items-center justify-center gap-2 group">
                <Github className="w-5 h-5 group-hover:text-white transition-colors" />{" "}
                View on GitHub
              </button> */}
            </div>

            {/* Abstract Preview Mockup */}
            <div className="mt-16 mx-auto max-w-5xl bg-gray-900/50 border border-gray-800 rounded-xl p-4 backdrop-blur-sm shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 opacity-80">
                <div className="h-32 rounded-lg bg-gray-800/50 border border-gray-700/50 flex items-center justify-center">
                  <div className="w-3/4 h-3 bg-gray-700 rounded-full"></div>
                </div>
                <div className="h-32 rounded-lg bg-gray-800/50 border border-gray-700/50 flex flex-col gap-2 p-4">
                  <div className="w-full h-2 bg-gray-700 rounded-full"></div>
                  <div className="w-2/3 h-2 bg-gray-700 rounded-full"></div>
                  <div className="w-1/2 h-2 bg-gray-700 rounded-full mt-2"></div>
                </div>
                <div className="h-32 rounded-lg bg-gray-800/50 border border-gray-700/50 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/30"></div>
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
                  <button
                    key={cat.name}
                    className="w-full flex justify-between items-center text-gray-400 hover:text-white hover:bg-gray-800/50 py-2.5 px-3 rounded-lg transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <cat.icon className="w-4 h-4 group-hover:text-blue-400 transition-colors" />
                      <span>{cat.name}</span>
                    </div>
                    <span className="text-xs bg-gray-800 text-gray-500 py-0.5 px-2 rounded-full group-hover:text-gray-300 border border-transparent group-hover:border-gray-700 transition-colors">
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-800">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                Price Range
              </h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white group">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-600 bg-gray-800 checked:border-blue-500 checked:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <svg
                      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100"
                      width="10"
                      height="8"
                      viewBox="0 0 10 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="group-hover:translate-x-1 transition-transform">
                    Free Assets
                  </span>
                </label>
                <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white group">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-600 bg-gray-800 checked:border-blue-500 checked:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <svg
                      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100"
                      width="10"
                      height="8"
                      viewBox="0 0 10 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="group-hover:translate-x-1 transition-transform">
                    Under $10
                  </span>
                </label>
                <label className="flex items-center gap-3 text-gray-300 cursor-pointer hover:text-white group">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-600 bg-gray-800 checked:border-blue-500 checked:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <svg
                      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100"
                      width="10"
                      height="8"
                      viewBox="0 0 10 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="group-hover:translate-x-1 transition-transform">
                    Premium ($10+)
                  </span>
                </label>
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
                <span className="text-sm text-gray-500">Sort by:</span>
                <select className="bg-gray-900 border border-gray-700 text-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 cursor-pointer outline-none">
                  <option>Popularity</option>
                  <option>Newest</option>
                  <option>Price: Low to High</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {featuredAssets.map((asset) => (
                <div
                  key={asset.id}
                  className="group bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/10 flex flex-col relative"
                >
                  {/* Preview Image Area */}
                  <div
                    className={`w-full h-48 bg-gradient-to-br ${asset.gradient} relative flex items-center justify-center p-6 group-hover:brightness-110 transition-all overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-black/10"></div>
                    {/* Mock UI Element for Preview */}
                    <div className="w-full h-full bg-gray-900/90 rounded-lg shadow-xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative transform group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-500">
                      <ImageIcon className="text-gray-600 w-10 h-10 group-hover:text-gray-400 transition-colors" />
                    </div>
                    <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-2 py-1 rounded text-xs font-medium text-white border border-white/10 z-10">
                      {asset.category}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors cursor-pointer truncate pr-2">
                        {asset.name}
                      </h4>
                      <div className="flex items-center gap-1 bg-gray-800 px-1.5 py-0.5 rounded text-xs text-yellow-500 flex-shrink-0">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{asset.rating}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 mb-4">
                      {asset.reviews} sales • By GitCards
                    </p>

                    <div className="mt-auto pt-4 border-t border-gray-800 flex items-center gap-3">
                      <span className="text-lg font-bold text-white">
                        ${asset.price}
                      </span>
                      <div className="flex-1"></div>
                      <button className="bg-transparent hover:bg-gray-800 text-gray-300 text-sm font-medium py-1.5 px-3 rounded-lg transition-colors border border-gray-700 hover:border-gray-600 hover:text-white">
                        Edit
                      </button>
                      <button className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium py-1.5 px-3 rounded-lg transition-colors shadow-lg shadow-blue-900/20">
                        Buy
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button className="text-gray-400 hover:text-white border-b border-gray-700 hover:border-white pb-1 transition-all text-sm font-medium uppercase tracking-wide">
                View All Assets
              </button>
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
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    All Assets
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Generators
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Resources</h5>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Community
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              &copy; 2025 GitCards. All Rights Reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
                aria-label="Website"
              >
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
