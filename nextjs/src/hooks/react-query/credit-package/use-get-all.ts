import { useQuery } from "@tanstack/react-query";
import api from "@/config/api/client";
import { GetCreditPackagesResponseType } from "@schemas/credit-package/base";

async function getCreditPackages() {
  const { data } = await api.get<GetCreditPackagesResponseType>("/credit-packages");
  return data;
}

export function useGetCreditPackages() {
  return useQuery({
    queryKey: ["credit-packages"],
    queryFn: getCreditPackages,
  });
}
