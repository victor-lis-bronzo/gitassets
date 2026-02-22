import { Metadata } from "next";
import { notFound } from "next/navigation";

import { UserCardType } from "@gitassets/packages";
import { UserCardService } from "@gitassets/core";

import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";

import { Editor } from "@/modules/editor";
import { LivePreviewWrapper } from "@/modules/editor/components/live-preview-wrapper";

import SaveCardAction from "./actions/save-card";

export const metadata: Metadata = {
  title: "Editor | Git Assets",
};

interface EditorPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditorPage({ params }: EditorPageProps) {
  const { id } = await params;
  const session = await getServerSession(nextAuthOptions);

  if (!session || !session.user || !session.user.id) {
    notFound();
  }

  const userCard = await UserCardService.findById(id, session.user.id);

  if (!userCard) {
    return notFound();
  }

  async function saveCard(newFields: UserCardType["data"]) {
    "use server";
    await SaveCardAction({
      id,
      data: {
        ...userCard,
        data: newFields,
      },
    });
  }

  return (
    <Editor.Root initialFields={userCard.data as any} onSave={saveCard}>
      <Editor.Sidebar />
      <Editor.Preview>
        <LivePreviewWrapper svgContent={userCard.template.svgContent} className="lg:w-lg max-lg:w-sm max-md:w-7/12 max-md:min-w-72 max-md:mx-auto" />
      </Editor.Preview>
    </Editor.Root>
  );
}