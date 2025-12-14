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
  
  const { mutate: updateUser, isPending: isUpdating } = useUpdateUserCard(
    params.id
  );

  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    if (userCard?.data) {
      setFormData(userCard.data);
    }
  }, [userCard]);

  const handleInputChange = (key: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSaveChanges = () => {
    updateUser(
      { data: formData },
      {
        onSuccess: () => {
          toast.success("Card updated successfully!");
        },
        onError: () => {
          toast.error("Failed to update card.");
        },
      }
    );
  };

  const handleResetToDefaults = () => {
    if (userCard?.data) {
      setFormData(userCard.data);
      toast.info("Reset to last saved version.");
    }
  };

  const handleCopyCode = () => {
    const url = `${window.location.origin}/card/${params.id}`;
    navigator.clipboard.writeText(url);
    toast.success("Card URL copied to clipboard!");
  };

  const generatedSvg = useMemo(() => {
    if (!userCard?.template.svgContent) return "";
    
    let svg = userCard.template.svgContent;
    const data = userCard.data || {};
    
    // Simple replacement for {{key}}
    Object.keys(data).forEach((key) => {
      const value = data[key];
      // Create a regex to replace all occurrences of {{key}}
      const regex = new RegExp(`{{${key}}}`, "g");
      svg = svg.replace(regex, String(value));
    });
    
    return svg;
  }, [userCard]);

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen text-white">Loading...</div>;
  }

  if ((!userCard && !isLoading) || isError) {
    redirect("/customize");
  }

  const fieldsAsArray = (Object.keys(userCard?.template.fields) as any[]) || [];

  return (
    <div className="min-h-screen py-10 flex flex-col bg-[#0B1121] text-gray-100 overflow-x-hidden font-sans">
      <EditorHeader
        template={userCard!.template}
        onSaveChanges={handleSaveChanges}
        isUpdating={isUpdating}
      />

      <div className="flex-1 flex overflow-hidden">
        <ConfigurationSidebar
          fieldsAsArray={fieldsAsArray}
          formData={formData}
          onInputChange={handleInputChange}
          onResetToDefaults={handleResetToDefaults}
        />
        <PreviewArea generatedSvg={generatedSvg} onCopyCode={handleCopyCode} />
      </div>
    </div>
  );
}
