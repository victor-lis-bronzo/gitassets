import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { UserWithoutPasswordType } from "@schemas/user";

interface ProfileAccountDetailsProps {
  user: UserWithoutPasswordType;
}

export function ProfileAccountDetails({ user }: ProfileAccountDetailsProps) {
  return (
    <Card className="md:col-span-2 bg-gray-900 border-gray-800 text-white">
      <CardHeader>
        <CardTitle>Account Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            {/* @ts-ignore */}
            <Label htmlFor="name" className="text-gray-400">
              Full Name
            </Label>
            <Input
              id="name"
              value={user.name || ""}
              disabled
              className="bg-gray-950 border-gray-800 text-gray-300 cursor-default focus-visible:ring-0"
            />
          </div>
          <div className="space-y-2">
            {/* @ts-ignore */}
            <Label htmlFor="email" className="text-gray-400">
              Email
            </Label>
            <Input
              id="email"
              value={user.email || ""}
              disabled
              className="bg-gray-950 border-gray-800 text-gray-300 cursor-default focus-visible:ring-0"
            />
          </div>
          <div className="space-y-2">
            {/* @ts-ignore */}
            <Label htmlFor="credits" className="text-gray-400">
              Credits
            </Label>
            <Input
              id="credits"
              value={user.credits?.toString() || "0"}
              disabled
              className="bg-gray-950 border-gray-800 text-gray-300 cursor-default focus-visible:ring-0"
            />
          </div>
          <div className="space-y-2">
            {/* @ts-ignore */}
            <Label htmlFor="id" className="text-gray-400">
              User ID
            </Label>
            {/* @ts-ignore */}
            <Input
              id="id"
              value={user.id || ""}
              disabled
              className="bg-gray-950 border-gray-800 text-gray-300 cursor-default focus-visible:ring-0"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
