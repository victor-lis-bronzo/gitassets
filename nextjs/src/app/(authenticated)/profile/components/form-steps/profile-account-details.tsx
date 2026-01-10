import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";

import { UpdateProfileSchema, UpdateProfileType } from "@schemas/user";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { LockIcon, SaveIcon, UnlockIcon } from "lucide-react";
import { useSendUpdateCode } from "@/hooks/react-query/user/use-send-update-code";

interface ProfileAccountDetailsProps {
  user: UpdateProfileType;
  handleFormSubmit?: (data: UpdateProfileType) => void;
}

export function ProfileAccountDetails({
  user,
  handleFormSubmit,
}: ProfileAccountDetailsProps) {
  const [isLocked, setIsLocked] = useState<boolean>(true);

  const { mutate: sendUpdateCode } = useSendUpdateCode();

  const form = useForm<UpdateProfileType>({
    resolver: zodResolver(UpdateProfileSchema as any),
    defaultValues: {
      email: user.email,
      name: user.name,
      password: "",
    },
  });

  async function onSubmit(data: UpdateProfileType) {
    handleFormSubmit?.(data);
    sendUpdateCode();
  }

  return (
    <Card className="md:col-span-2 bg-gray-900 border-gray-800 text-white">
      <CardHeader>
        <CardTitle>Account Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                disabled={isLocked}
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    {/* @ts-ignore */}
                    <FormLabel htmlFor="name" className="text-gray-400">
                      Full Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        id="name"
                        className="bg-gray-950 border-gray-800 text-gray-300 focus-visible:ring-0"
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                disabled={isLocked}
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    {/* @ts-ignore */}
                    <FormLabel htmlFor="email" className="text-gray-400">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        id="email"
                        type="email"
                        className="bg-gray-950 border-gray-800 text-gray-300 focus-visible:ring-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                disabled={isLocked}
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    {/* @ts-ignore */}
                    <FormLabel htmlFor="password" className="text-gray-400">
                      New Password (Optional)
                    </FormLabel>
                    <FormControl>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        className="bg-gray-950 border-gray-800 text-gray-300 focus-visible:ring-0"
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <footer className="flex items-center justify-end mt-4">
              <Button
                type="submit"
                className="w-full md:w-auto"
                disabled={isLocked}
              >
                <SaveIcon className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full md:w-auto ml-2"
                onClick={() => setIsLocked(!isLocked)}
              >
                {isLocked ? <LockIcon className="h-4 w-4" /> : <UnlockIcon className="h-4 w-4" />}
              </Button>
            </footer>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
