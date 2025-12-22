"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/config/api/client";

export const deleteCardTemplateFn = async (id: string) => {
  const response = await api.delete(`/card-templates/${id}`);
  return response.data;
};

export const useDeleteCardTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCardTemplateFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["card-templates"] });
      toast.success("Card template deleted successfully!");
    },
    onError: (error: any) => {
      const errorMessage = error.response?.data?.message || "An unexpected error occurred.";
      toast.error(errorMessage);
    },
  });
};
