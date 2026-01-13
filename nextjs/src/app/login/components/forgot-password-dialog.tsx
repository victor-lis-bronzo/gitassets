"use client";

import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useSendLoginCode } from "@/hooks/api/auth/use-send-login-code";

export function ForgotPasswordDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const { mutate: sendLoginCode, isPending: isSendingCode } =
    useSendLoginCode();

  const handleSendCode = () => {
    const result = z.string().email().safeParse(email);
    if (!result.success) {
      toast.error("Please enter a valid email address.");
      return;
    }

    sendLoginCode(
      { email },
      {
        onSuccess: () => {
          toast.success(
            "Login code sent! You can use it as your password for 15 minutes."
          );
          setIsOpen(false);
        },
        onError: (error: any) => {
          const message =
            error.response?.data?.message || "Failed to send code.";
          toast.error(message);
        },
      }
    );
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      {/* @ts-ignore */}
      <AlertDialogTrigger asChild>
        <button
          type="button"
          className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
        >
          Forgot password?
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent className="bg-[#0F1629] border-gray-800 text-gray-100">
        <AlertDialogHeader>
          {/* @ts-ignore */}
          <AlertDialogTitle>Passwordless Login</AlertDialogTitle>
          {/* @ts-ignore */}
          <AlertDialogDescription className="text-gray-400">
            Enter your email address to receive a login code.
            <br />
            <span className="text-yellow-500/90 mt-2 block text-xs">
              Note: For the next 15 minutes, this code can be used as your
              password too.
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="py-4">
          {/* @ts-ignore */}
          <Label htmlFor="forgot-email" className="text-gray-300 mb-2 block">
            Email
          </Label>
          <Input
            id="forgot-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="bg-gray-900/50 border-gray-700 text-white"
          />
        </div>
        <AlertDialogFooter>
          {/* @ts-ignore */}
          <AlertDialogCancel className="bg-transparent border-gray-700 text-gray-400 hover:bg-gray-800 hover:text-white">
            Cancel
          </AlertDialogCancel>
          <Button
            onClick={handleSendCode}
            disabled={isSendingCode}
            className="bg-blue-600 hover:bg-blue-500 text-white"
          >
            {isSendingCode ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Send Code"
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
