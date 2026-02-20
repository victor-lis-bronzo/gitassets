import api from "@/config/api/client";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { CreditPackageIdType } from '@gitassets/packages'

type BuyCreditPackageResponse = {
  message: string;
  payment_url: string;
};

async function buyCreditPackage({ id }: {id: CreditPackageIdType}) {
  toast.info("Faça o login novamente para recarregar seus créditos.");
  const { data } = await api.post<BuyCreditPackageResponse>(
    `/credit-packages/${id}/buy`
  );
  return data;
}

export function useBuyCreditPackage() {
  const { update: updateSession } = useSession();
  return useMutation({
    mutationFn: buyCreditPackage,
    onSuccess: async (data: BuyCreditPackageResponse) => {
      window.location.href = data.payment_url;
      setTimeout(() => {
        updateSession();
      }, 2000);
    },
    onError: () => {
      toast.error("Failed to initiate purchase.");
    },
  });
}
