// @ts-nocheck
// or
// @ts-ignore
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AssetTabs() {
  return (
    <Tabs defaultValue="all" className="w-full mb-8">
      <TabsList className="bg-gray-900/50 border border-gray-800 p-1 h-auto">
        <TabsTrigger
          value="all"
          className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400 px-4 py-2"
        >
          All Assets
        </TabsTrigger>
        {/* <TabsTrigger value="cards" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400 px-4 py-2">Cards</TabsTrigger> */}
      </TabsList>
    </Tabs>
  );
}
