import { useMutation } from "@tanstack/react-query";
import api from "@/config/api/client";

type BuyCreditPackageResponse = {
  message: string;
  payment_url: string;
};

async function buyCreditPackage(id: string) {
  const { data } = await api.post<BuyCreditPackageResponse>(`/credit-packages/${id}/buy`);
  return data;
}

export function useBuyCreditPackage() {
  return useMutation({
    mutationFn: buyCreditPackage,
  });
}
