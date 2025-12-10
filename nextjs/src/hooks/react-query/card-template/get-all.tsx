import { CardTemplateWithUserType } from "@schemas/card-template";
import api from "@/config/api/client";
import { useServerAPI } from "@/config/api/server";
import { useQuery } from "@tanstack/react-query";

export type UseGetAllCardTemplatesOptions = {
  enabled?: boolean;
  query?: string;
  creditCost?: number | null;
  initialData?: CardTemplateWithUserType[];
};

export const getAllCardTemplatesFn = async ({ query, creditCost }: { query?: string; creditCost?: number | null }) => {
  const isClientSide = typeof window !== "undefined";

  const params = {} as Record<string, string | number | null>;

  if (query) {
    params.query = query;
  }

  if (creditCost !== undefined && creditCost !== null) {
    params.creditCost = creditCost;
  }

  if (isClientSide) {
    const response = await api.get<{ cardTemplates: CardTemplateWithUserType[] }>(
      "/card-templates",
      {
        params,
      }
    );
    return response.data.cardTemplates as CardTemplateWithUserType[];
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

    return (await response?.json()).cardTemplates as CardTemplateWithUserType[];
  }
};

export default function useGetAllCardTemplates(
  options?: UseGetAllCardTemplatesOptions
) {
  return useQuery({
    queryKey: ["card-templates", { query: options?.query, creditCost: options?.creditCost }],

    queryFn: () => getAllCardTemplatesFn({ query: options?.query, creditCost: options?.creditCost }),
    enabled: options?.enabled,
    initialData: options?.initialData,
    staleTime: 1000 * 60 * 1,
  });
}