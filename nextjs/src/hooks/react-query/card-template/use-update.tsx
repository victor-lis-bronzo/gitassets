"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/config/api/client";
import { UpdateCardTemplateType } from "@schemas/card-template";

interface UpdateVariables {
  id: string;
  data: UpdateCardTemplateType;
}

export const updateCardTemplateFn = async ({ id, data }: UpdateVariables) => {
  const response = await api.put(`/card-templates/${id}`, data);
  return response.data;
};

export const useUpdateCardTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCardTemplateFn,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["card-templates"] });
      // Also invalidate the specific card template query if one exists
      queryClient.invalidateQueries({ queryKey: ["card-template", data.id] });
      toast.success("Card template updated successfully!");
    },
    onError: (error: any) => {
      const errorMessage = error.response?.data?.message || "An unexpected error occurred.";
      toast.error(errorMessage);
    },
  });
};
