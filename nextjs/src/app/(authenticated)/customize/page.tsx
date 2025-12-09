"use client";

import Link from "next/link";
import {
  Search,
  User as UserIcon,
  LayoutTemplate,
  Code,
  Edit3,
  Download,
  Clock,
  Plus
} from "lucide-react";

// Shadcn Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import useGetUserCards from "@/hooks/react-query/user-card/get-all";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function CustomizeDashboard() {
  const session = useSession();
  const { data: userCards, isLoading, isError } = useGetUserCards({
    enabled: session.status === "authenticated",
  });

  return (
    <div className="min-h-screen py-14 bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">
      <main className="flex-1 container mx-auto px-6 py-8">
        {/* Page Title & Actions */}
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

        <Tabs defaultValue="all" className="w-full mb-8">
          <TabsList className="bg-gray-900/50 border border-gray-800 p-1 h-auto">
            <TabsTrigger value="all" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400 px-4 py-2">All Assets</TabsTrigger>
            {/* <TabsTrigger value="cards" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400 px-4 py-2">Cards</TabsTrigger> */}
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading &&
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="bg-gray-900 border-gray-800 flex flex-col overflow-hidden">
                <Skeleton className="w-full h-40" />
                <CardContent className="p-4 flex-1">
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-3 w-1/2" />
                </CardContent>
                <Separator className="bg-gray-800" />
                <CardFooter className="p-3 bg-gray-900/50 flex justify-between">
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-7 w-7 rounded-full" />
                </CardFooter>
              </Card>
            ))}

          {isError && <p className="text-red-500">Error fetching your cards.</p>}

          {userCards?.map((card) => (
            <Card key={card.id} className="bg-gray-900 border-gray-800 hover:border-gray-600 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/10 flex flex-col overflow-hidden group">
              <div className={`w-full h-40 bg-gradient-to-br from-gray-600/20 to-gray-500/20 relative flex items-center justify-center p-6 group-hover:brightness-110 transition-all`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="w-full h-full bg-gray-900/90 rounded-lg shadow-xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative transform group-hover:scale-105 transition-transform duration-500">
                  <LayoutTemplate className="text-gray-600 w-8 h-8" />
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                  <Link href={`/customize/${card.id}`}>
                    <Button size="sm" className="bg-white text-black hover:bg-gray-200 font-semibold">
                      <Edit3 className="w-4 h-4 mr-2" /> Open Editor
                    </Button>
                  </Link>
                </div>
              </div>

              <CardContent className="p-4 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors truncate">
                    Card {card.templateId.substring(0, 6)}...
                  </h4>
                </div>
                <p className="text-xs text-gray-500 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" /> Edited {new Date(card.updatedAt).toLocaleDateString()}
                </p>
              </CardContent>

              <Separator className="bg-gray-800" />

              <CardFooter className="p-3 bg-gray-900/50 flex justify-between">
                <Badge variant="outline" className="border-gray-700 text-gray-400 text-[10px] font-normal">
                  Card
                </Badge>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400 hover:text-white">
                  <Download className="w-3.5 h-3.5" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
