import { GetUserCardResponseType, UserCardType } from "@schemas/user-card";
import api from "@/config/api/client";
import { useQuery } from "@tanstack/react-query";

export type UseGetUserCardOptions = {
  id: string;
  enabled?: boolean;
  initialData?: GetUserCardResponseType["userCard"];
};

export const getUserCardFn = async (id: string) => {
  const response = await api.get<{ userCard: GetUserCardResponseType["userCard"] }>(
    `/user-cards/${id}`
  );
  return response.data.userCard;
};

export default function useGetUserCard(options: UseGetUserCardOptions) {
  return useQuery({
    queryKey: ["user-card", options.id],
    queryFn: () => getUserCardFn(options.id),
    enabled: options.enabled,
    initialData: options.initialData,
    staleTime: 1000 * 60 * 1,
  });
}
