"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Box, ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SignInForm } from "./sign-in-form";
import { SignUpForm } from "./sign-up-form";
import { VerifyCodeForm } from "./verify-code-form";

type tabsType = "signin" | "signup" | "verify-code";

export default function AuthLayout() {
  const [emailForVerification, setEmailForVerification] = useState<
    string | null
  >(null);
  const [activeTab, setActiveTab] = useState<tabsType>("signin");

  const handleVerificationRequired = ({ email }: { email: string }) => {
    setEmailForVerification(email);
    setActiveTab("verify-code");
  };

  const handleToggleTab = (tab: tabsType) => {
    setActiveTab(tab);
  };

  useEffect(() => {
    if (activeTab !== "verify-code") {
      setEmailForVerification(null);
    }

    console.log("Active Tab:", activeTab);
    console.log("Email for Verification:", emailForVerification);
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="mb-8 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <Link
          href="/"
          className="flex items-center gap-2 cursor-pointer group mb-2"
        >
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-900/20 group-hover:scale-105 transition-transform">
            <Box className="w-6 h-6 text-white" />
          </div>
        </Link>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Welcome to GitCards
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Your developer marketplace awaits.
        </p>
      </div>

      <div className="w-full max-w-md px-4 animate-in zoom-in-95 duration-500">
        {/* @ts-ignore */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* @ts-ignore */}
          <TabsList className="grid w-full grid-cols-2 bg-[#0F1629] border border-gray-800 p-1 mb-6">
            {/* @ts-ignore */}
            <TabsTrigger
              value="signin"
              className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400"
            >
              Sign In
            </TabsTrigger>
            {/* @ts-ignore */}
            <TabsTrigger
              value="signup"
              className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400"
            >
              Sign Up
            </TabsTrigger>
          </TabsList>

          {/* @ts-ignore */}
          <TabsContent value="signin">
            <SignInForm onVerificationRequired={handleVerificationRequired} />
          </TabsContent>

          {/* @ts-ignore */}
          <TabsContent value="signup">
            <SignUpForm />
          </TabsContent>

          {emailForVerification && (
            <>
              {/* @ts-ignore */}
              <TabsContent value="verify-code">
                {/* @ts-ignore */}
                <VerifyCodeForm
                  email={emailForVerification}
                  handleToggleTab={handleToggleTab}
                />
              </TabsContent>
            </>
          )}
        </Tabs>
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-white transition-colors flex items-center justify-center gap-1"
          >
            <ArrowRight className="w-4 h-4 rotate-180" /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
