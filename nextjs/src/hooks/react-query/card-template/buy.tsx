import api from "@/config/api/client";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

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
  const { status } = useSession();
  const router = useRouter();

  return useMutation<
    BuyCardTemplateResponse,
    AxiosError<ApiError> | Error,
    { cardTemplateId: string }
  >({
    mutationFn: async (variables) => {
      if (status !== "authenticated") {
        throw new Error("UNAUTHENTICATED");
      }
      return buyCardTemplateFn(variables);
    },
    onSuccess: (data) => {
      toast.success(data.message || "Redirecting to payment...");
      window.location.href = data.payment_url;
    },
    onError: (error) => {
      if (error instanceof Error && error.message === "UNAUTHENTICATED") {
        toast.error("You must be logged in to make a purchase.");
        router.push("/login");  
      } else if (error instanceof AxiosError) {
        const errorMessage =
          error.response?.data?.message || "An unexpected error occurred.";
        toast.error(errorMessage);
      } else {
        toast.error("An unexpected error occurred.");
      }
    },
  });
}
