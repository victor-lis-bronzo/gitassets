import Link from "next/link";
import { ArrowLeft, Download, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CardTemplateType } from "@schemas/card-template";
import useUpdateUserCard from "@/hooks/react-query/user-card/update";
import { GetUserCardResponseType } from "@schemas/user-card";

interface EditorHeaderProps {
  card: GetUserCardResponseType["userCard"];
}

export function EditorHeader({ card }: EditorHeaderProps) {
  console.log(card);
  const { mutate: updateUser, isPending: isUpdating } = useUpdateUserCard(
    card.id
  );

  return (
    <header className="h-14 border-b border-gray-800 bg-[#0B1121] flex items-center justify-between px-4 lg:px-6 shrink-0 z-10">
      <div className="flex items-center gap-4">
        <Link href="/customize">
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
        </Link>
        <Separator orientation="vertical" className="h-6 bg-gray-700" />
        <div className="flex items-center gap-2">
          <span className="font-semibold text-white">{card.template.name}</span>
          {/* <Badge
            variant="secondary"
            className="bg-blue-900/30 text-blue-400 border-blue-900/50 text-xs"
          >
            Template
          </Badge> */}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-500 mr-2 hidden sm:block">
          Price:{" "}
          <span className="text-white font-medium">
            R$ {card.template.creditCost.toFixed(2)}
          </span>
        </span>
      </div>
    </header>
  );
}
