"use client";

import Link from "next/link";
import { Box, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { UserMenu } from "./components/user-menu";
import { useRouter } from "next/navigation";
import { CoinsIcon } from "lucide-react";
import { NavbarMenu } from "./components/navbar-menu";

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
          {/* <Button
            variant="ghost"
            className="text-gray-300 hover:text-white hover:bg-gray-800/50"
            onClick={() => router.push('/profile')}
          >
            Profile
          </Button> */}
        </nav>

        <div className="flex items-center gap-3">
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

          <NavbarMenu/>
        </div>
      </div>
    </header>
  );
}
