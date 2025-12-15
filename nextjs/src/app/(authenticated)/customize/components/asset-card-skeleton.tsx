// @ts-nocheck
// or
// @ts-ignore
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export function AssetCardSkeleton() {
  return (
    <Card className="bg-gray-900 border-gray-800 flex flex-col overflow-hidden">
      <Skeleton className="w-full h-40" />
      <CardContent className="p-4 flex-1">
        <Skeleton className="h-4 w-3/4 mb-2" />
        <Skeleton className="h-3 w-1/2" />
      </CardContent>
      <Separator className="bg-gray-800" />
      <CardFooter className="p-3 bg-gray-900/50 flex justify-between">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-7 w-7 rounded-full" />
      </CardFooter>
    </Card>
  );
}
