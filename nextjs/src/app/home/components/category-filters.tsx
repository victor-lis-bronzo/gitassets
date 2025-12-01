import {
  Box,
  Code,
  Filter,
  ImageIcon,
  LayoutTemplate,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const categories = [
  { name: "All Assets", icon: Box, count: 124 },
  { name: "Profile Cards", icon: LayoutTemplate, count: 45 },
  { name: "Icons & Badges", icon: ImageIcon, count: 32 },
  { name: "Readme Templates", icon: Code, count: 28 },
];

export function CategoryFilters() {
  return (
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
  );
}
