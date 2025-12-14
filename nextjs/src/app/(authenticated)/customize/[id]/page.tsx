"use client";

import React, { useState, useMemo, useCallback } from "react";
import { redirect, useParams } from "next/navigation";
import useGetUserCard from "@/hooks/react-query/user-card/get-one";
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

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1121] text-gray-100 overflow-x-hidden font-sans">
      <EditorHeader card={userCard!} />

      <div className="flex-1 flex overflow-hidden">
        <ConfigurationSidebar 
          card={userCard!} 
        />
        <PreviewArea card={userCard!} />
      </div>
    </div>
  );
}
