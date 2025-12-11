import { UserCardType, GetUserCardsResponseType } from "@schemas/user-card";
import api from "@/config/api/client";
import { useQuery } from "@tanstack/react-query";

export type UseGetUserCardsOptions = {
  enabled?: boolean;
  initialData?: GetUserCardsResponseType['userCards'];
};

export const getUserCardsFn = async () => {
  const response = await api.get<{ userCards: GetUserCardsResponseType['userCards'] }>(
    "/user-cards"
  );
  return response.data.userCards;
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