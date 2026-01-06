// @ts-nocheck
// or
// @ts-ignore
"use client";

import Link from "next/link";
import { Mail, Lock, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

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

const signInSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export function SignInForm({
  onVerificationRequired,
}: {
  onVerificationRequired: ({ email }: { email: string }) => void;
}) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
  });

  const handleSignIn = async (data: SignInFormValues) => {
    try {
      const result = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
      });

      if (result?.error) {
        if (result.error === "requiresVerification") {
          console.log(
            "requiresVerification: A verification code has been sent to your email."
          );
          onVerificationRequired({ email: data.email });
          toast.info("A verification code has been sent to your email.");
        } else {
          toast.error("Invalid credentials. Please try again.");
        }
      } else if (result?.ok) {
        toast.success("Signed in successfully!");
        router.push("/");
      }
    } catch (error) {
      console.error("An unexpected error occurred during sign-in:", error);
      toast.error("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <Card className="bg-[#0F1629]/80 border-gray-800 backdrop-blur-xl shadow-2xl">
      <CardHeader>
        <CardTitle className="text-xl text-white">
          Access your account
        </CardTitle>
        <CardDescription className="text-gray-400">
          Enter your credentials to continue.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit(handleSignIn)} className="space-y-4">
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
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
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
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-lg shadow-blue-900/20"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              "Sign In"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
