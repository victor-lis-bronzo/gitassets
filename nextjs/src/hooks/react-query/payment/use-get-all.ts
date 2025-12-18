"use client";

import { useQuery } from "@tanstack/react-query";

import api from "@/config/api/client";
import { PaymentType } from "@schemas/payment/base";

export type useGetPaymentsOptions = {
  enabled?: boolean;
};

export const getPaymentsFn = async (): Promise<PaymentType[]> => {
  const { data } = await api.get<{ payments: PaymentType[] }>("/payments");
  return data.payments;
};

export const useGetPayments = (options?: useGetPaymentsOptions) => {
  return useQuery<PaymentType[], Error>({
    queryKey: ["payments"],
    queryFn: getPaymentsFn,
    enabled: options?.enabled,
  });
};
