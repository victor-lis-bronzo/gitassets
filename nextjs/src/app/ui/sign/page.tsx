"use client";

import Link from "next/link";
import {
  Box,
  Github,
  Mail,
  Lock,
  User,
  ArrowRight,
  Loader2
} from "lucide-react";
import { useState } from "react";

// Shadcn Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Simulação de loading para feedback visual
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col items-center justify-center relative overflow-hidden">

      {/* Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      {/* Logo Header */}
      <div className="mb-8 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <Link href="/" className="flex items-center gap-2 cursor-pointer group mb-2">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-900/20 group-hover:scale-105 transition-transform">
            <Box className="w-6 h-6 text-white" />
          </div>
        </Link>
        <h1 className="text-2xl font-bold text-white tracking-tight">Welcome to GitCards</h1>
        <p className="text-gray-400 text-sm mt-1">Your developer marketplace awaits.</p>
      </div>

      {/* Main Auth Card */}
      <div className="w-full max-w-md px-4 animate-in zoom-in-95 duration-500">
        <Tabs defaultValue="signin" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-[#0F1629] border border-gray-800 p-1 mb-6">
            <TabsTrigger value="signin" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400">
              Sign In
            </TabsTrigger>
            <TabsTrigger value="signup" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400">
              Sign Up
            </TabsTrigger>
          </TabsList>

          {/* SIGN IN TAB */}
          <TabsContent value="signin">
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
                    <Label htmlFor="email-signin" className="text-gray-300">Email</Label>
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
                      <Label htmlFor="password-signin" className="text-gray-300">Password</Label>
                      <Link href="#" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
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
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-lg shadow-blue-900/20" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
                  </Button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-800" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-[#0F1629] px-2 text-gray-500">Or continue with</span>
                  </div>
                </div>

                <Button variant="outline" className="w-full border-gray-700 bg-gray-900/50 text-gray-300 hover:bg-gray-800 hover:text-white transition-all">
                  <Github className="mr-2 h-4 w-4" /> GitHub
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* SIGN UP TAB */}
          <TabsContent value="signup">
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
                    <Label htmlFor="name-signup" className="text-gray-300">Full Name</Label>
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
                    <Label htmlFor="email-signup" className="text-gray-300">Email</Label>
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
                    <Label htmlFor="password-signup" className="text-gray-300">Password</Label>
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
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-lg shadow-blue-900/20" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <span className="flex items-center">Create Account <ArrowRight className="ml-2 h-4 w-4" /></span>}
                  </Button>
                </form>

                <div className="text-center text-xs text-gray-500 mt-4">
                  By clicking continue, you agree to our <Link href="#" className="underline hover:text-blue-400">Terms of Service</Link> and <Link href="#" className="underline hover:text-blue-400">Privacy Policy</Link>.
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-8 text-center">
          <Link href="/" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center justify-center gap-1">
            <ArrowRight className="w-4 h-4 rotate-180" /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}