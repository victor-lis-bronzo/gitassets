import api from "@/config/api/client";
import { useQuery } from "@tanstack/react-query";
import { GetUserCardResponseType } from "@schemas/user-card";

export const getUserCardFn = async (id: string) => {
  const response = await api.get<GetUserCardResponseType>(`/user-cards/${id}`);
  return response.data;
};

export const useGetUserCard = (id: string) => {
  return useQuery<GetUserCardResponseType, Error>({
    queryKey: ["user-card", id],
    queryFn: () => getUserCardFn(id),
  });
};
