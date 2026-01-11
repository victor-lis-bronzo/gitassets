import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { UpdateProfileType } from "@schemas/user";
import { useUpdateProfile } from "@/hooks/react-query/user/use-update-profile";
import { toast } from "sonner";
import { useSession } from "next-auth/react";

const verifyCodeSchema = z.object({
  code: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

type VerifyCodeFormValues = z.infer<typeof verifyCodeSchema>;

interface ProfileCodeVerificationProps {
  email?: string;
  userUpdated: UpdateProfileType;
  onCancel?: () => void;
}

export function ProfileCodeVerification({
  email,
  onCancel,
  userUpdated,
}: ProfileCodeVerificationProps) {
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

  const { mutate: updateProfile } = useUpdateProfile();
  const { update: updateSession } = useSession();

  const handleVerifyCode = async ({ code }: VerifyCodeFormValues) => {
    updateProfile({ ...userUpdated, code }, {
      onSuccess: () => {
        toast.success("Profile updated successfully!");
        updateSession();
      },
      onError: (error: any) => {
        const errorMessage =
          error.response?.data?.message || "An unexpected error occurred.";
        toast.error(errorMessage);
      }
    });
  };

  return (
    <Card className="md:col-span-2 bg-gray-900 border-gray-800 text-white flex flex-col justify-between">
      <CardHeader>
        <CardTitle>Verify Change</CardTitle>
        <CardDescription className="text-gray-400">
          Enter the code sent to {email || "your email"} to confirm the changes.
        </CardDescription>
      </CardHeader>

      <form
        onSubmit={handleSubmit(handleVerifyCode)}
        className="flex-1 flex flex-col justify-between"
      >
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {/* @ts-ignore */}
            <Label htmlFor="code" className="text-gray-400">
              Verification Code
            </Label>
            <div className="flex justify-center md:justify-start">
              <Controller
                name="code"
                control={control}
                render={({ field }) => (
                  <InputOTP maxLength={6} {...field}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} className="border-gray-700" />
                      <InputOTPSlot index={1} className="border-gray-700" />
                      <InputOTPSlot index={2} className="border-gray-700" />
                      <InputOTPSlot index={3} className="border-gray-700" />
                      <InputOTPSlot index={4} className="border-gray-700" />
                      <InputOTPSlot index={5} className="border-gray-700" />
                    </InputOTPGroup>
                  </InputOTP>
                )}
              />
            </div>
            {errors.code && (
              <p className="text-red-500 text-xs mt-1">{errors.code.message}</p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex gap-4 pt-6 border-t border-gray-800/50">
          <Button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-medium"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              "Verify Code"
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
