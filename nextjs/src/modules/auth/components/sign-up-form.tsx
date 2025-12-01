"use client";

import Link from "next/link";
import { Mail, Lock, User, ArrowRight, Loader2 } from "lucide-react";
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

export function SignUpForm() {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <Card className="bg-[#0F1629]/80 border-gray-800 backdrop-blur-xl shadow-2xl">
      <CardHeader>
        <CardTitle className="text-xl text-white">Create an account</CardTitle>
        <CardDescription className="text-gray-400">
          Start customizing your GitHub profile today.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleAuth} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name-signup" className="text-gray-300">
              Full Name
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
              <Input
                id="name-signup"
                placeholder="John Doe"
                type="text"
                className="pl-9 bg-gray-900/50 border-gray-700 text-white focus-visible:ring-blue-600"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email-signup" className="text-gray-300">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
              <Input
                id="email-signup"
                placeholder="name@example.com"
                type="email"
                className="pl-9 bg-gray-900/50 border-gray-700 text-white focus-visible:ring-blue-600"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password-signup" className="text-gray-300">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
              <Input
                id="password-signup"
                placeholder="Create a password"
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
              <span className="flex items-center">
                Create Account <ArrowRight className="ml-2 h-4 w-4" />
              </span>
            )}
          </Button>
        </form>

        <div className="text-center text-xs text-gray-500 mt-4">
          By clicking continue, you agree to our{" "}
          <Link
            href="#"
            className="underline hover:text-blue-400"
          >
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            href="#"
            className="underline hover:text-blue-400"
          >
            Privacy Policy
          </Link>
          .
        </div>
      </CardContent>
    </Card>
  );
}
