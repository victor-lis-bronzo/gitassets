"use client";

import { useSession } from "next-auth/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const { data: session } = useSession();
  const user = session?.user;

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans flex items-center justify-center">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">
      <main className="container mx-auto px-6 py-4">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-white mb-2">My Profile</h2>
          <p className="text-gray-400">
            View and manage your profile information.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-1 bg-gray-900 border-gray-800 text-white">
            <CardHeader className="flex flex-col items-center">
              {/* @ts-ignore */}
              <Avatar className="h-24 w-24 mb-4 border-2 border-gray-700">
                {/* @ts-ignore */}
                <AvatarImage src={user.image || ""} alt={user.name || ""} />
                {/* @ts-ignore */}
                <AvatarFallback className="text-4xl text-white font-bold pt-1">
                  {user.name?.[0]?.toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-xl">{user.name}</CardTitle>
              <CardDescription className="text-gray-400">
                {user.email}
              </CardDescription>
              <div className="mt-4 flex gap-2">
                <Badge
                  variant="secondary"
                  className="bg-blue-900/50 text-blue-200 border-blue-800"
                >
                  {user.role}
                </Badge>
                {/* @ts-ignore */}
                {user.isVerified && (
                  <Badge className="bg-green-900/50 text-green-200 border-green-800">
                    Verified
                  </Badge>
                )}
              </div>
            </CardHeader>
          </Card>

          <Card className="md:col-span-2 bg-gray-900 border-gray-800 text-white">
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  {/* @ts-ignore */}
                  <Label htmlFor="name" className="text-gray-400">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    value={user.name || ""}
                    disabled
                    className="bg-gray-950 border-gray-800 text-gray-300 cursor-default focus-visible:ring-0"
                  />
                </div>
                <div className="space-y-2">
                  {/* @ts-ignore */}
                  <Label htmlFor="email" className="text-gray-400">
                    Email
                  </Label>
                  <Input
                    id="email"
                    value={user.email || ""}
                    disabled
                    className="bg-gray-950 border-gray-800 text-gray-300 cursor-default focus-visible:ring-0"
                  />
                </div>
                <div className="space-y-2">
                  {/* @ts-ignore */}
                  <Label htmlFor="credits" className="text-gray-400">
                    Credits
                  </Label>
                  <Input
                    id="credits"
                    value={user.credits?.toString() || "0"}
                    disabled
                    className="bg-gray-950 border-gray-800 text-gray-300 cursor-default focus-visible:ring-0"
                  />
                </div>
                <div className="space-y-2">
                  {/* @ts-ignore */}
                  <Label htmlFor="id" className="text-gray-400">
                    User ID
                  </Label>
                  {/* @ts-ignore */}
                  <Input
                    id="id"
                    value={user.id || ""}
                    disabled
                    className="bg-gray-950 border-gray-800 text-gray-300 cursor-default focus-visible:ring-0"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
