"use client";

import Link from "next/link";
import { Box, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { UserMenu } from "../../app/(public)/home/components/user-menu";
import { useRouter } from "next/navigation";
import { CoinsIcon } from "lucide-react";

export function Header() {
  const { data: session } = useSession();
  const router = useRouter()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B1121]/80 backdrop-blur-md border-b border-gray-800">
      <div className="container mx-auto px-6 h-16 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 cursor-pointer group">
          <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
            <Box className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-100 transition-colors">
            GitCards
          </h1>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <Button
            variant="ghost"
            className="text-gray-300 hover:text-white hover:bg-gray-800/50"
            onClick={() => router.push('/marketplace')}
          >
            Marketplace
          </Button>
          <Button
            variant="ghost"
            className="text-gray-300 hover:text-white hover:bg-gray-800/50"
            onClick={() => router.push('/customize')}
          >
            Customizer
          </Button>
          <Button
            variant="ghost"
            className="text-gray-300 hover:text-white hover:bg-gray-800/50"
            onClick={() => router.push('/credits')}
          >
            Credits
          </Button>
        </nav>

        <div className="flex items-center gap-3">
          {/* <div className="relative hidden lg:block w-64">
            <Input
              type="text"
              placeholder="Search assets..."
              className="bg-gray-900/50 border-gray-700 text-gray-200 pl-10 rounded-full focus-visible:ring-blue-500"
            />
            <Search className="w-4 h-4 text-gray-500 absolute top-1/2 -translate-y-1/2 left-3.5" />
          </div> */}

          {/* <Button
            variant="ghost"
            size="icon"
            className="relative hover:bg-gray-800 text-gray-400 hover:text-white rounded-full"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-[#0B1121]"></span>
          </Button> */}

          {session?.user ? (
            <>
              <UserMenu user={session.user} />
              <span className="flex justify-center items-center">
                <CoinsIcon className="w-5 h-5 inline-block text-yellow-400 mr-1.5" />
                <h1 className="text-white font-bold">{session.user.credits} credits</h1>
              </span>
            </>
          ) : (
            <Button
              variant="outline"
              className="hidden sm:flex items-center gap-2 border-gray-700 bg-transparent text-gray-300 hover:bg-gray-800 hover:text-white rounded-full"
            >
              <Link href="/login">
                <span>Login</span>
              </Link>
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-gray-400"
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
