// @ts-nocheck
// or
// @ts-ignore
import {
  SlidersHorizontal,
  RefreshCcw,
  SaveIcon,
  RefreshCcwDot,
  LinkIcon,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { GetUserCardResponseType } from "@schemas/user-card";
import { ConfigFormFields } from "./configuration-fields";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import useUpdateUserCard from "@/hooks/react-query/user-card/update";
import { toast } from "sonner";

interface ConfigurationSidebarProps {
  card: GetUserCardResponseType["userCard"];
  handleCopyCode: () => void;
}

export function ConfigurationSidebar({ card, handleCopyCode }: ConfigurationSidebarProps) {
  const dataAsArray = Object.keys(card.data).map((key) => ({
    key,
    value: card.data[key],
  }));

  const { mutate: updateUser, isPending: isUpdating } = useUpdateUserCard(
    card.id
  );

  const schemaShape = dataAsArray.reduce((acc, field) => {
    acc[field.key] = z.string();
    return acc;
  }, {} as Record<string, any>);

  const formSchema = z.object(schemaShape);

  const defaultValues = dataAsArray.reduce((acc, field) => {
    acc[field.key] = field.value || "";
    return acc;
  }, {} as Record<string, any>);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    updateUser(
      {
        data: values,
      },
      {
        onSuccess: (data: any) => {
          toast.success("User card updated successfully!");
        },
        onError: (error: any) => {
          toast.error("Failed to update user card.");
        },
      }
    );
  }

  return (
    <ScrollArea>
      <aside className="w-full lg:w-[400px] border-r border-gray-800 bg-[#0F1629] flex flex-col shrink-0 z-10 shadow-xl">
        <div className="p-4 border-b border-gray-800 bg-[#0F1629]">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" /> Configuration
          </h3>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col flex-1 overflow-hidden"
          >
            <ScrollArea className="flex-1">
              <div className="p-6 space-y-6">
                <ConfigFormFields form={form} fields={dataAsArray} />
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-gray-800 bg-[#0F1629]">
              <Button
                variant="secondary"
                className="w-full bg-blue-800 text-white hover:bg-blue-700"
              >
                Save Changes <SaveIcon className="w-4 h-4" />
              </Button>
              <Button
                onClick={(e) => {
                  e.preventDefault();
                  form.reset();
                  handleCopyCode();
                }}
                variant="secondary"
                className="w-full bg-gray-700 text-white hover:bg-gray-600 mt-4"
              >
                <LinkIcon className="w-4 h-4" />
                Copy Link
              </Button>
            </div>
          </form>
        </Form>
      </aside>
    </ScrollArea>
  );
}
