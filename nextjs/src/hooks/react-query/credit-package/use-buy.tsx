import { useMutation } from "@tanstack/react-query";
import api from "@/config/api/client";
import { toast } from "sonner";

type BuyCreditPackageResponse = {
  message: string;
  payment_url: string;
};

async function buyCreditPackage(id: string) {
  const { data } = await api.post<BuyCreditPackageResponse>(
    `/credit-packages/${id}/buy`
  );
  return data;
}

export function useBuyCreditPackage() {
  return useMutation({
    mutationFn: buyCreditPackage,
    onSuccess: (data: any) => {
      window.location.href = data.payment_url;
    },
    onError: () => {
      toast.error("Failed to initiate purchase.");
    },
  });
}
