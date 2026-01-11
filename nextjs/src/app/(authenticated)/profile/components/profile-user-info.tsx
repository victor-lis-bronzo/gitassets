import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UserWithoutPasswordType } from "@schemas/user";

interface ProfileUserInfoProps {
  user: UserWithoutPasswordType;
}

export function ProfileUserInfo({ user }: ProfileUserInfoProps) {
  return (
    <Card className="md:col-span-1 bg-gray-900 border-gray-800 text-white">
      <CardHeader className="flex flex-col items-center my-auto">
        {/* @ts-ignore */}
        <Avatar className="h-24 w-24 mb-4 border-2 border-gray-700">
          {/* @ts-ignore */}
          <AvatarImage src={user.image || ""} alt={user.name || ""} />
          {/* @ts-ignore */}
          <AvatarFallback className="text-4xl text-white font-bold pt-1">
            {user.name?.[0]?.toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="text-xl">{user.name}</CardTitle>
        <CardDescription className="text-gray-400">
          {user.email}
        </CardDescription>
        <div className="mt-4 flex gap-2">
          <Badge
            variant="secondary"
            className="bg-blue-900/50 text-blue-200 border-blue-800"
          >
            {user.role}
          </Badge>
          {/* @ts-ignore */}
          {user.isVerified && (
            <Badge className="bg-green-900/50 text-green-200 border-green-800">
              Verified
            </Badge>
          )}
        </div>
      </CardHeader>
    </Card>
  );
}
