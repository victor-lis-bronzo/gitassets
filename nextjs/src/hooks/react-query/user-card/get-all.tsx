import { UserCard } from "@/_types/user-card";
import api from "@/config/api/client";
import { useQuery } from "@tanstack/react-query";

export type UseGetUserCardsOptions = {
  enabled?: boolean;
  initialData?: UserCard[];
};

export const getUserCardsFn = async () => {
  const response = await api.get<{ userCards: UserCard[] }>(
    "/user-cards"
  );
  return response.data.userCards as UserCard[];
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