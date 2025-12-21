"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/config/api/client";
import { CreateCardTemplateType } from "@schemas/card-template";

export const createCardTemplateFn = async (data: CreateCardTemplateType) => {
  const response = await api.post("/card-templates", data);
  return response.data;
};

export const useCreateCardTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCardTemplateFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["card-templates"] });
      toast.success("Card template created successfully!");
    },
    onError: (error: any) => {
      const errorMessage = error.response?.data?.message || "An unexpected error occurred.";
      toast.error(errorMessage);
    },
  });
};
