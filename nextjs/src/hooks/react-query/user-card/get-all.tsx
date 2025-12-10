import { UserCardType } from "@schemas/user-card";
import api from "@/config/api/client";
import { useQuery } from "@tanstack/react-query";

export type UseGetUserCardsOptions = {
  enabled?: boolean;
  initialData?: UserCardType[];
};

export const getUserCardsFn = async () => {
  const response = await api.get<{ userCards: UserCardType[] }>(
    "/user-cards"
  );
  return response.data.userCards as UserCardType[];
};

export default function useGetUserCards(
  options?: UseGetUserCardsOptions
) {
  return useQuery({
    queryKey: ["user-cards"],
    queryFn: () => getUserCardsFn(),
    enabled: options?.enabled,
    initialData: options?.initialData,
    staleTime: 1000 * 60 * 1,
  });
}