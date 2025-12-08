import { CardTemplate } from "@/_types/card-template";
import api from "@/config/api/client";
import { useServerAPI } from "@/config/api/server";
import { useQuery } from "@tanstack/react-query";

export type UseGetAllCardTemplatesOptions = {
  enabled?: boolean;
  query?: string;
  price?: number | null;
  initialData?: CardTemplate[];
};

export const getAllCardTemplatesFn = async ({ query, price }: { query?: string; price?: number | null }) => {
  const isClientSide = typeof window !== "undefined";

  const params = {} as Record<string, string | number | null>;

  if (query) {
    params.query = query;
  }

  if (price !== undefined && price !== null) {
    params.price = price;
  }

  if (isClientSide) {
    const response = await api.get<{ cardTemplates: CardTemplate[] }>(
      "/card-templates",
      {
        params,
      }
    );
    return response.data.cardTemplates as CardTemplate[];
  } else {
    const response = await useServerAPI({
      method: "GET",
      url: `card-templates`,
      params,
    });

    if (!response?.ok) {
      console.error("Failed to fetch card templates", response);
      return [];
    }

    return (await response?.json()).cardTemplates as CardTemplate[];
  }
};

export default function useGetAllCardTemplates(
  options?: UseGetAllCardTemplatesOptions
) {
  return useQuery({
    queryKey: ["card-templates", { query: options?.query, price: options?.price }],

    queryFn: () => getAllCardTemplatesFn({ query: options?.query, price: options?.price }),
    enabled: options?.enabled,
    initialData: options?.initialData,
    staleTime: 1000 * 60 * 1,
  });
}