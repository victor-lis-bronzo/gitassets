// @ts-nocheck
// or
// @ts-ignore
"use client";

import useGetAllCardTemplates from "@/hooks/react-query/card-template/get-all";
import { useDeleteCardTemplate } from "@/hooks/react-query/card-template/use-delete-card-template";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardTemplateType } from "@schemas/card-template";
import { CardTemplateDialog } from "./card-template-dialog";
import { Trash } from "lucide-react";

export function CardTemplatesList() {
  const { data: cardTemplates, isLoading, error } = useGetAllCardTemplates();
  const { mutate: deleteTemplate, isPending: isDeleting } =
    useDeleteCardTemplate();

  if (isLoading) {
    return <div>Loading card templates...</div>;
  }

  if (error) {
    return <div>Error loading card templates: {error.message}</div>;
  }

  const getVisibilityBadge = (visibility: CardTemplateType["visibility"]) => {
    switch (visibility) {
      case "PUBLIC":
        return (
          <Badge variant="default" className="bg-blue-500 text-white">
            PUBLIC
          </Badge>
        );
      case "PRIVATE":
        return <Badge variant="secondary">PRIVATE</Badge>;
      default:
        return <Badge variant="outline">{visibility}</Badge>;
    }
  };

  return (
    <>
      <div className="flex justify-end mb-4">
        <CardTemplateDialog />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Visibility</TableHead>
            <TableHead>Credit Cost</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cardTemplates?.map((template) => (
            <TableRow key={template.id}>
              <TableCell className="font-medium">{template.name}</TableCell>
              <TableCell>{getVisibilityBadge(template.visibility)}</TableCell>
              <TableCell>{template.creditCost}</TableCell>
              <TableCell>
                {new Date(template.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell className="flex justify-end space-x-2">
                <CardTemplateDialog cardTemplate={template} />
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" disabled={isDeleting}>
                      <Trash className="h-4 w-4 text-red-500" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="bg-gray-900 border-gray-800 text-white">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently
                        delete the card template.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => deleteTemplate(template.id)}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        Continue
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
