import { useMutation } from "@tanstack/react-query";
import api from "@/config/api/client";
import { toast } from "sonner";
import { signOut } from "next-auth/react";

type BuyCreditPackageResponse = {
  message: string;
  payment_url: string;
};

async function buyCreditPackage(id: string) {
  toast.info("Faça o login novamente para recarregar seus créditos.");
  const { data } = await api.post<BuyCreditPackageResponse>(
    `/credit-packages/${id}/buy`
  );
  return data;
}

export function useBuyCreditPackage() {
  return useMutation({
    mutationFn: buyCreditPackage,
    onSuccess: async (data: BuyCreditPackageResponse) => {
      window.location.href = data.payment_url;
      setTimeout(() => {
        signOut({ callbackUrl: "/login" });
      }, 2000);
    },
    onError: () => {
      toast.error("Failed to initiate purchase.");
    },
  });
}
