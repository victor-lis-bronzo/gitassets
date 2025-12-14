import { SlidersHorizontal, RefreshCcw, SaveIcon } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { FormField } from "./form-field";
import { GetUserCardResponseType } from "@schemas/user-card";
import { ConfigForm } from "./config-form";

interface ConfigurationSidebarProps {
  card: GetUserCardResponseType["userCard"];
}

export function ConfigurationSidebar({ card }: ConfigurationSidebarProps) {
  const { template } = card;
  const fieldsAsArray = Object.keys(template.fields).map((key) => ({
    key,
    value: template.fields[key],
  }));

  return (
    <aside className="w-full lg:w-[400px] border-r border-gray-800 bg-[#0F1629] flex flex-col shrink-0 z-10 shadow-xl">
      <div className="p-4 border-b border-gray-800 bg-[#0F1629]">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" /> Configuration
        </h3>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* {fieldsAsArray.map((field) => (
            <h1>{field.key}: {field.value}</h1>
            <FormField
              key={field.key}
              field={field.value}
            />
          ))} */}
          <ConfigForm fields={fieldsAsArray} />
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-gray-800 bg-[#0F1629]">
        <Button
          variant="secondary"
          className="w-full bg-blue-800 text-white hover:bg-blue-700"
        >
          Save Changes <SaveIcon className="w-4 h-4" />
        </Button>
        {/* <Button
          variant="secondary"
          className="w-full bg-gray-800 text-gray-300 hover:bg-gray-700"
          onClick={onResetToDefaults}
        >
          <RefreshCcw className="w-4 h-4 mr-2" /> Reset to Defaults
        </Button> */}
      </div>
    </aside>
  );
}
