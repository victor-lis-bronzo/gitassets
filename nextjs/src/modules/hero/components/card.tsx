import { cn } from "@/lib/utils";
import { HeroCardProps } from "../_types/hero";

export function Card({ children, className }: HeroCardProps) {
  return (
    <div
      className={cn(
        "relative w-full max-w-md aspect-[5/4] bg-gray-900/40 border border-white/10 rounded-2xl p-6",
        "backdrop-blur-sm shadow-2xl",
        "transform transition-all duration-700 ease-out hover:scale-[1.02]",
        "rotate-y-[-7deg] rotate-x-[5deg]",
        "shadow-[#2DDC84]/20",
        className,
      )}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      <div className="relative h-full w-full flex flex-col gap-4">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
        </div>

        <div className="flex-1 rounded-lg bg-[#0B0A15]/50 border border-white/5 p-4 overflow-hidden">
          {children}
        </div>
      </div>

      <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
    </div>
  );
}
