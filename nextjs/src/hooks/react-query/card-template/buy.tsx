import api from "@/config/api/client";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";

export type BuyCardTemplateResponse = {
  message: string;
  payment_url: string;
};

export const buyCardTemplateFn = async ({
  cardTemplateId,
}: {
  cardTemplateId: string;
}) => {
  const response = await api.post<BuyCardTemplateResponse>(
    `/card-templates/${cardTemplateId}/buy`
  );
  return response.data;
};

type ApiError = {
  message: string;
};

export default function useBuyCardTemplate() {
  return useMutation<
    BuyCardTemplateResponse,
    AxiosError<ApiError>,
    { cardTemplateId: string }
  >({
    mutationFn: buyCardTemplateFn,
    onSuccess: (data) => {
      toast.success(data.message || "Redirecting to payment...");
      window.location.href = data.payment_url;
    },
    onError: (error) => {
      const errorMessage =
        error.response?.data?.message || "An unexpected error occurred.";
      toast.error(errorMessage);
    },
  });
}
