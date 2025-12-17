import { Input } from "@/components/ui/input";

type FeaturedAssetsHeaderProps = {
  onSearchChange: (query: string) => void;
};

export function FeaturedAssetsHeader({
  onSearchChange,
}: FeaturedAssetsHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-4">
      <div>
        <h3 className="text-2xl font-bold text-white">Featured Assets</h3>
        <p className="text-gray-400 text-sm mt-1">
          Hand-picked by our design team
        </p>
      </div>

      {/* <div className="flex items-center gap-4">
        <Input
          type="search"
          placeholder="Search assets..."
          className="bg-gray-900 border-gray-700 text-gray-300 focus:ring-blue-500 w-[200px]"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div> */}
    </div>
  );
}
