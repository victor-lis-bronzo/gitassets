import { UserCardType } from "@schemas/user-card";
import api from "@/config/api/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export type UpdateUserCardPayload = Partial<Pick<UserCardType, "data" | "templateId">>;
export const updateUserCardFn = async ({ id, payload }: { id: string; payload: UpdateUserCardPayload }) => {
  const response = await api.put<{ userCard: UserCardType }>(
    `/user-cards/${id}`,
    payload
  );
  return response.data.userCard;
};

export default function useUpdateUserCard(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateUserCardPayload) => updateUserCardFn({ id, payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-cards"] });
      queryClient.invalidateQueries({ queryKey: ["user-card", id] });
    },
  });
}
