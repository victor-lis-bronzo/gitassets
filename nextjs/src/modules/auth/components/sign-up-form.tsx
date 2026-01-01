// @ts-nocheck
// or
// @ts-ignore
"use client";

import Link from "next/link";
import { Mail, Lock, User, ArrowRight, Loader2, KeyRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSignUpMutation } from "@/hooks/api/auth/use-sign-up";
import { useVerifyAccountMutation } from "@/hooks/api/auth/use-verify-account";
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

const signUpSchema = z.object({
  name: z.string().min(1, { message: "Full name is required." }),
  email: z.string().email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
});

const verifySchema = z.object({
  code: z.string().length(6, { message: "Code must be 6 digits." }),
});

type SignUpFormValues = z.infer<typeof signUpSchema>;
type VerifyFormValues = z.infer<typeof verifySchema>;

export function SignUpForm() {
  const router = useRouter();
  const signUpMutation = useSignUpMutation();
  const verifyAccountMutation = useVerifyAccountMutation();
  const [isVerificationStep, setIsVerificationStep] = useState(false);
  const [email, setEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  });

  const {
    register: registerVerify,
    handleSubmit: handleSubmitVerify,
    formState: { errors: errorsVerify },
  } = useForm<VerifyFormValues>({
    resolver: zodResolver(verifySchema),
  });

  const handleSignUp = async (data: SignUpFormValues) => {
    signUpMutation.mutate(data, {
      onSuccess: () => {
        toast.success("Account created! Please verify your email.");
        setEmail(data.email);
        setIsVerificationStep(true);
      },
      onError: (error: any) => {
        const message =
          error.response?.data?.message || "An error occurred during sign up.";
        toast.error(message);
      },
    });
  };

  const handleVerify = async (data: VerifyFormValues) => {
    verifyAccountMutation.mutate(
      { email, code: data.code },
      {
        onSuccess: () => {
          toast.success("Account verified successfully! Please sign in.");
          router.push("/login");
          // Force a page reload or state update if needed, but router push should be enough
          // switching tabs via URL parameter if supported would be better, but simple redirect works
        },
        onError: (error: any) => {
          const message =
            error.response?.data?.message || "Invalid verification code.";
          toast.error(message);
        },
      }
    );
  };

  if (isVerificationStep) {
    return (
      <Card className="bg-[#0F1629]/80 border-gray-800 backdrop-blur-xl shadow-2xl animate-in fade-in slide-in-from-right-4 duration-500">
        <CardHeader>
          <CardTitle className="text-xl text-white">Verify Account</CardTitle>
          <CardDescription className="text-gray-400">
            Enter the code sent to {email}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form
            onSubmit={handleSubmitVerify(handleVerify)}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="code" className="text-gray-300">
                Verification Code
              </Label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                <Input
                  id="code"
                  placeholder="123456"
                  type="text"
                  maxLength={6}
                  className="pl-9 bg-gray-900/50 border-gray-700 text-white focus-visible:ring-blue-600 font-mono tracking-widest text-lg"
                  {...registerVerify("code")}
                />
                {errorsVerify.code && (
                  <p className="text-red-500 text-xs mt-1">
                    {errorsVerify.code.message}
                  </p>
                )}
              </div>
            </div>
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-lg shadow-blue-900/20"
              disabled={verifyAccountMutation.isPending}
            >
              {verifyAccountMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <span className="flex items-center">
                  Verify Account <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              )}
            </Button>
          </form>
          <div className="text-center text-xs text-gray-500 mt-4">
             Didn't receive the code?{" "}
            <button
               type="button"
               onClick={() => toast.info("Resend functionality not implemented yet.")}
               className="underline hover:text-blue-400"
            >
              Resend
            </button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-[#0F1629]/80 border-gray-800 backdrop-blur-xl shadow-2xl">
      <CardHeader>
        <CardTitle className="text-xl text-white">Create an account</CardTitle>
        <CardDescription className="text-gray-400">
          Start customizing your GitHub profile today.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit(handleSignUp)} className="space-y-4">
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
                {...register("name")}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}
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
            disabled={signUpMutation.isPending}
          >
            {signUpMutation.isPending ? (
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
          <Link href="#" className="underline hover:text-blue-400">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="#" className="underline hover:text-blue-400">
            Privacy Policy
          </Link>
          .
        </div>
      </CardContent>
    </Card>
  );
}
