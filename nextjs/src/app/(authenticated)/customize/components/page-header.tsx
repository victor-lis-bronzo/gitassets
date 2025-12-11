import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function PageHeader() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">My Library</h2>
        <p className="text-gray-400">Manage and customize your purchased assets.</p>
      </div>
      <Link href="/marketplace">
        <Button className="bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20">
          <Plus className="w-4 h-4 mr-2" /> Browse New Assets
        </Button>
      </Link>
    </div>
  );
}
