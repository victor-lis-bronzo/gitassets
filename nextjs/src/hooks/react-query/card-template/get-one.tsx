import { CardTemplate } from "@/_types/card-template";
import api from "@/config/api/client";
import { useQuery } from "@tanstack/react-query";

export type UseGetCardTemplateOptions = {
  id: string;
  enabled?: boolean;
  initialData?: CardTemplate;
};

export const getCardTemplateFn = async (id: string) => {
  const response = await api.get<{ cardTemplate: CardTemplate }>(
    `/card-templates/${id}`
  );
  return response.data.cardTemplate as CardTemplate;
};

export default function useGetCardTemplate(
  options: UseGetCardTemplateOptions
) {
  return useQuery({
    queryKey: ["card-template", options.id],
    queryFn: () => getCardTemplateFn(options.id),
    enabled: options.enabled,
    initialData: options.initialData,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
