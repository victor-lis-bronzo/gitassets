"use client";

import React, { useState, useEffect, useMemo } from "react";
import { redirect, useParams } from "next/navigation";
import useGetUserCard from "@/hooks/react-query/user-card/get-one";
import useUpdateUserCard from "@/hooks/react-query/user-card/update";
import { GetUserCardResponseType } from "@schemas/user-card";
import { toast } from "sonner";

import { EditorHeader } from "./components/editor-header";
import { ConfigurationSidebar } from "./components/configuration-sidebar";
import { PreviewArea } from "./components/preview-area";

export default function CustomizePage() {
  const params = useParams<{ id: string }>();

  const {
    data: userCard,
    isLoading,
    isError,
  } = useGetUserCard({ id: params.id });

  const handleCopyCode = () => {
    const url = `${window.location.origin}/card/${params.id}`;
    navigator.clipboard.writeText(url);
    toast.success("Card URL copied to clipboard!");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen text-white">
        Loading...
      </div>
    );
  }

  if ((!userCard && !isLoading) || isError) {
    redirect("/customize");
  }

  const fieldsAsArray = (Object.keys(userCard?.template.fields) as any[]) || [];

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1121] text-gray-100 overflow-x-hidden font-sans">
      <EditorHeader card={userCard!} />

      <div className="flex-1 flex overflow-hidden">
        <ConfigurationSidebar card={userCard!} />
        {/* <PreviewArea generatedSvg={generatedSvg} onCopyCode={handleCopyCode} /> */}
      </div>
    </div>
  );
}
