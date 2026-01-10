"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/config/api/client";

export const sendUpdateCodeFn = async () => {
  const response = await api.post<{ message: string }>("/users/send-update-code");
  return response.data;
};

export const useSendUpdateCode = () => {
  return useMutation({
    mutationFn: sendUpdateCodeFn,
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error: any) => {
      const errorMessage =
        error.response?.data?.message || "An unexpected error occurred.";
      toast.error(errorMessage);
    },
  });
};
