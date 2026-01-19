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

  const handleCopyCode = () => {
    const apiUrl = process.env.NODE_ENV === "development"
      ? `http://localhost:3000/api/card/`
      : `https://gitcards.victorlisbronzo.me/api/card/`;
    const randomRefresh = `?v=${Math.random().toString(36).substring(2, 8)}`;
    navigator?.clipboard?.writeText(apiUrl + `${userCard!.id}` + randomRefresh);
    toast.success("Card URL copied to clipboard!");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1121] text-gray-100 overflow-x-hidden font-sans">
      <EditorHeader card={userCard!} />

      <div className="flex-1 flex overflow-hidden max-h-[calc(100vh-60px)]">
        <ConfigurationSidebar card={userCard!} handleCopyCode={handleCopyCode} />
        <PreviewArea card={userCard!} handleCopyCode={handleCopyCode} />
      </div>
    </div>
  );
}
