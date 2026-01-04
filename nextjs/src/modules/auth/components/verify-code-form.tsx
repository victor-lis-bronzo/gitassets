import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form"; // Import Controller
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { signIn } from "next-auth/react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const verifyCodeSchema = z.object({
  code: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

type VerifyCodeFormValues = z.infer<typeof verifyCodeSchema>;

interface VerifyCodeFormProps {
  email: string;
}

export function VerifyCodeForm({ email }: VerifyCodeFormProps) {
  const router = useRouter();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm<VerifyCodeFormValues>({
    resolver: zodResolver(verifyCodeSchema),
    defaultValues: {
      code: "",
    },
  });

    const handleVerifyCode = async (data: VerifyCodeFormValues) => {
      try {
        const result = await signIn("credentials", {
          redirect: false,
          email,
          code: data.code,
          callbackUrl: "/",
        });

        if (result?.error) {
          toast.error("Invalid code. Please try again.");
        } else if (result?.ok) {
          toast.success("Account verified successfully!");
          router.push("/");
        }
      } catch (error) {
        console.error(
          "An unexpected error occurred during code verification:",
          error
        );
        toast.error("An unexpected error occurred. Please try again.");
      }
    };

  return (
    <Card className="bg-[#0F1629]/80 border-gray-800 backdrop-blur-xl shadow-2xl">
      <CardHeader>
        <CardTitle className="text-xl text-white">
          Verify your account
        </CardTitle>
        <CardDescription className="text-gray-400">
          Enter the 6-digit code sent to {email}.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit(handleVerifyCode)} className="space-y-4">
          <div className="space-y-2">
            {/* @ts-ignore */}
            <Label htmlFor="code" className="text-gray-300">
              Verification Code
            </Label>
            <Controller
              name="code"
              control={control}
              render={({ field }) => (
                <InputOTP maxLength={6} {...field}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              )}
            />
            {errors.code && (
              <p className="text-red-500 text-xs mt-1">{errors.code.message}</p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-lg shadow-blue-900/20"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              "Verify Code"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}