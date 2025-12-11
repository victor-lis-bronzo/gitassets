import { SlidersHorizontal, RefreshCcw } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { FormField } from "./form-field";

interface ConfigurationSidebarProps {
  fieldsAsArray: any[]; // Adjust type as needed
  formData: Record<string, any>;
  onInputChange: (key: string, value: any) => void;
  onResetToDefaults: () => void;
}

export function ConfigurationSidebar({
  fieldsAsArray,
  formData,
  onInputChange,
  onResetToDefaults,
}: ConfigurationSidebarProps) {
  return (
    <aside className="w-full lg:w-[400px] border-r border-gray-800 bg-[#0F1629] flex flex-col shrink-0 z-10 shadow-xl">
      <div className="p-4 border-b border-gray-800 bg-[#0F1629]">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" /> Configuration
        </h3>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {fieldsAsArray.map((field: any) => (
            <FormField
              key={field.key}
              field={field}
              formData={formData}
              onInputChange={onInputChange}
            />
          ))}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-gray-800 bg-[#0F1629]">
        <Button
          variant="secondary"
          className="w-full bg-gray-800 text-gray-300 hover:bg-gray-700"
          onClick={onResetToDefaults}
        >
          <RefreshCcw className="w-4 h-4 mr-2" /> Reset to Defaults
        </Button>
      </div>
    </aside>
  );
}
