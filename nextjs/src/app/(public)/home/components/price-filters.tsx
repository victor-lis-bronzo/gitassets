import { CheckCircle2 } from "lucide-react";

export function PriceFilters() {
  return (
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
  );
}
