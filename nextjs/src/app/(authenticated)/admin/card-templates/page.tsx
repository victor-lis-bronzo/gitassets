import { CardTemplatesList } from "./components/card-templates-list";

export default function AdminCardTemplatesPage() {
  return (
    <div className="mx-auto px-8 bg-[#0B1121] text-gray-100 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Card Templates Management</h1>
        <p className="text-gray-400 mt-2">
          Create, view, and manage all card templates.
        </p>
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <CardTemplatesList />
      </div>
    </div>
  );
}
