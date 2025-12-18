"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CardTemplateForm } from "./card-template-form";
import { useCreateCardTemplate } from "@/hooks/react-query/card-template/use-create-card-template";
import { useUpdateCardTemplate } from "@/hooks/react-query/card-template/use-update-card-template";
import { CardTemplateType, CreateCardTemplateType } from "@schemas/card-template";
import { Pencil } from "lucide-react";

interface CardTemplateDialogProps {
  cardTemplate?: CardTemplateType;
}

export function CardTemplateDialog({ cardTemplate }: CardTemplateDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate: createTemplate, isPending: isCreating } = useCreateCardTemplate();
  const { mutate: updateTemplate, isPending: isUpdating } = useUpdateCardTemplate();

  const isEditMode = !!cardTemplate;
  const isLoading = isCreating || isUpdating;

  const handleSubmit = (data: CreateCardTemplateType) => {
    let parsedData = { ...data };
    console.log("Submitted data:", parsedData);
    try {
      if (typeof parsedData.fields === 'string') {
        parsedData.fields = JSON.parse(parsedData.fields);
      }
    } catch (error) {
      console.error("Invalid JSON for fields:", parsedData.fields);
      return;
    }

    if (isEditMode) {
      updateTemplate(
        { id: cardTemplate.id, data: parsedData },
        { onSuccess: () => setIsOpen(false) }
      );
    } else {
      createTemplate(parsedData, {
        onSuccess: () => setIsOpen(false),
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {isEditMode ? (
          <Button variant="ghost" size="icon">
            <Pencil className="h-4 w-4" />
          </Button>
        ) : (
          <Button>Create New Template</Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-150 max-h-[80svh] overflow-y-auto bg-gray-900 border-gray-800 text-white">
        <DialogHeader>
          <DialogTitle>{isEditMode ? "Edit" : "Create"} Card Template</DialogTitle>
        </DialogHeader>
        <CardTemplateForm
          onSubmit={handleSubmit}
          defaultValues={cardTemplate}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  );
}
