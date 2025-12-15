// @ts-nocheck
// or
// @ts-ignore
"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";

const PRICE_OPTIONS = [
  { label: "Free Assets", value: 0 },
  { label: "Under 100 credits", value: 100 },
  { label: "Premium (under 200 credits)", value: 200 },
];

type PriceFiltersProps = {
  selectedPrice: number | null;
  onPriceChange: (value: number | null) => void;
};

export function PriceFilters({
  selectedPrice,
  onPriceChange,
}: PriceFiltersProps) {
  const handlePriceChange = (value: number) => {
    onPriceChange(value);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
          Price Range
        </h3>
        {selectedPrice !== null && (
          <Button
            variant="link"
            className="text-xs text-gray-500 hover:text-white h-auto p-0"
            onClick={() => onPriceChange(null)}
          >
            Clear
          </Button>
        )}
      </div>
      <RadioGroup
        value={selectedPrice?.toString()}
        onValueChange={(value) => handlePriceChange(Number(value))}
        className="space-y-3"
      >
        {PRICE_OPTIONS.map((option) => (
          <div key={option.value} className="flex items-center gap-2">
            <RadioGroupItem
              value={option.value.toString()}
              id={`price-${option.value}`}
              className="border-gray-700 bg-gray-900 text-white checked:bg-blue-600 checked:border-blue-600 focus:ring-blue-500"
            />
            <Label htmlFor={`price-${option.value}`} className="text-gray-300">
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
