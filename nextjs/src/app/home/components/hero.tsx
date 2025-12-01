import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PromoCard } from "./promo-card";

export function Hero() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-6 text-center">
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
        </div>
        <PromoCard />
      </div>
    </section>
  );
}
