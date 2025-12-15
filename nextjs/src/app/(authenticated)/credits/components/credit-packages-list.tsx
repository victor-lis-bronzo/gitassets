"use client";

import { useGetCreditPackages } from "@/hooks/react-query/credit-package/use-get-all";
import { useBuyCreditPackage } from "@/hooks/react-query/credit-package/use-buy";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coins, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export function CreditPackagesList() {
  const { data, isLoading } = useGetCreditPackages();
  const { mutate: buyPackage, isPending } = useBuyCreditPackage();
  const router = useRouter();
  const { data: session } = useSession();

  const handleBuy = (id: string) => {
    if (!session) {
      toast.error("Please log in to purchase credits.");
      router.push("/login");
      return;
    }

    buyPackage(id, {
      onSuccess: (data: any) => {
        window.location.href = data.payment_url;
      },
      onError: () => {
        toast.error("Failed to initiate purchase.");
      }
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="animate-spin text-white" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {data?.creditPackages.map((pkg: any) => (
        <Card key={pkg.id} className="bg-gray-900 border-gray-800 text-white hover:border-blue-500/50 transition-colors">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2 text-white">
              <Coins className="text-yellow-500" />
              {pkg.name}
            </CardTitle>
            <CardDescription className="text-gray-400">
              {pkg.credits} Credits
            </CardDescription>
          </CardHeader>
          <CardContent>
             <p className="text-3xl font-bold text-blue-400">R$ {pkg.price.toFixed(2)}</p>
          </CardContent>
          <CardFooter>
            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white" 
              onClick={() => handleBuy(pkg.id)}
              disabled={isPending}
            >
              {isPending ? <Loader2 className="animate-spin mr-2 w-4 h-4" /> : null}
              Buy Now
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
