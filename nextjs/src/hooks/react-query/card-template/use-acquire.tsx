import api from "@/config/api/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { GetUserCardResponseType } from "@schemas/user-card";

export const acquireCardTemplateFn = async ({
  cardTemplateId,
}: {
  cardTemplateId: string;
}) => {
  const response = await api.post<GetUserCardResponseType>(
    `/card-templates/${cardTemplateId}/acquire`
  );
  return response.data;
};

type ApiError = {
  message: string;
};

export default function useAcquireCardTemplate() {
  const { status, update } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation<
    GetUserCardResponseType,
    AxiosError<ApiError> | Error,
    { cardTemplateId: string }
  >({
    mutationFn: async (variables: any) => {
      if (status !== "authenticated") {
        throw new Error("UNAUTHENTICATED");
      }
      return acquireCardTemplateFn(variables);
    },
    onSuccess: async (data: any) => {
      toast.success("Card acquired successfully!");
      await update();
      router.push(`/customize`);
      queryClient.invalidateQueries({ queryKey: ["user-cards"] });
    },
    onError: (error: any) => {
      if (error instanceof Error && error.message === "UNAUTHENTICATED") {
        toast.error("You must be logged in to acquire a card.");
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
