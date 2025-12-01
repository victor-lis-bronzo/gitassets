
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function FeaturedAssetsHeader() {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-end mb-6 gap-4">
      <div>
        <h3 className="text-2xl font-bold text-white">Featured Assets</h3>
        <p className="text-gray-400 text-sm mt-1">
          Hand-picked by our design team
        </p>
      </div>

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
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
