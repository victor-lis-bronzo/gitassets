import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form"; // Import Controller
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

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
import { useVerifyAccount } from "@/hooks/api/auth/use-verify-account";

const verifyCodeSchema = z.object({
  code: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

type VerifyCodeFormValues = z.infer<typeof verifyCodeSchema>;

interface VerifyCodeFormProps {
  email: string;
  handleToggleTab: (tab: "signin" | "signup" | "verify-code") => void;
}

export function VerifyCodeForm({ email, handleToggleTab }: VerifyCodeFormProps) {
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

  const { mutate: verifyAccount } = useVerifyAccount()

  const handleVerifyCode = async ({ code }: VerifyCodeFormValues) => {
    verifyAccount({ email, code }, {
      onSuccess: async () => {
        toast.success("Your account has been successfully verified!");
        handleToggleTab("signin");
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data?.message ||
            "An error occurred while verifying your account. Please try again."
        );
        toast.info("Please sign in again to resend the verification code.");
      },
    });
  };

  return (
    <Card className="bg-[#0F1629]/80 border-gray-800 backdrop-blur-xl shadow-2xl">
      <CardHeader className="mx-auto w-full">
        <CardTitle className="text-xl text-white">
          Verify your account
        </CardTitle>
        <CardDescription className="text-gray-400 text-sm">
          Enter the code sent to {email}.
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
          {/* @ts-ignore */}
          <Label className="text-gray-400 text-sm">
            Didn't receive the code?{" "}
            <button
              type="button"
              className="text-blue-500 hover:underline"
              onClick={() => handleToggleTab("signin")}
            >
              Sign in again
            </button>{" "}
            to resend.
          </Label>
        </form>
      </CardContent>
    </Card>
  );
}
