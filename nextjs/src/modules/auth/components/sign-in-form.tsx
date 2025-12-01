"use client";

import Link from "next/link";
import { Mail, Lock, Loader2, Github } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SignInForm() {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <Card className="bg-[#0F1629]/80 border-gray-800 backdrop-blur-xl shadow-2xl">
      <CardHeader>
        <CardTitle className="text-xl text-white">Access your account</CardTitle>
        <CardDescription className="text-gray-400">
          Enter your credentials to continue.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleAuth} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email-signin" className="text-gray-300">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
              <Input
                id="email-signin"
                placeholder="name@example.com"
                type="email"
                className="pl-9 bg-gray-900/50 border-gray-700 text-white focus-visible:ring-blue-600"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password-signin" className="text-gray-300">
                Password
              </Label>
              <Link
                href="#"
                className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
              <Input
                id="password-signin"
                placeholder="••••••••"
                type="password"
                className="pl-9 bg-gray-900/50 border-gray-700 text-white focus-visible:ring-blue-600"
                required
              />
            </div>
          </div>
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-lg shadow-blue-900/20"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        {/* <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-800" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[#0F1629] px-2 text-gray-500">
              Or continue with
            </span>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full border-gray-700 bg-gray-900/50 text-gray-300 hover:bg-gray-800 hover:text-white transition-all"
        >
          <Github className="mr-2 h-4 w-4" /> GitHub
        </Button> */}
      </CardContent>
    </Card>
  );
}
