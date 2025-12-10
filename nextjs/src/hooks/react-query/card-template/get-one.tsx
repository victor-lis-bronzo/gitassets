import { CardTemplateType } from "@schemas/card-template";
import api from "@/config/api/client";
import { useQuery } from "@tanstack/react-query";

export type UseGetCardTemplateOptions = {
  id: string;
  enabled?: boolean;
  initialData?: CardTemplateType;
};

export const getCardTemplateFn = async (id: string) => {
  const response = await api.get<{ cardTemplate: CardTemplateType }>(
    `/card-templates/${id}`
  );
  return response.data.cardTemplate as CardTemplateType;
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
