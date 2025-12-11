"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import useGetUserCard from "@/hooks/react-query/user-card/get-one";
import useUpdateUserCard from "@/hooks/react-query/user-card/update";
import { GetUserCardResponseType } from "@schemas/user-card";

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
  const [generatedSvg, setGeneratedSvg] = useState<string>("");

  const template = userCard?.template;

  const fieldsAsArray = useMemo(() => {
    if (!template?.fields) return [];
    if (Array.isArray(template.fields)) return template.fields;
    if (typeof template.fields === 'object' && template.fields !== null) {
      return [template.fields];
    }
    return [];
  }, [template]);

  // Initialize form data when userCard is loaded
  useEffect(() => {
    if (userCard) {
      const initialData: Record<string, any> = {};
      fieldsAsArray.forEach((field: any) => {
        // Prioritize userCard.data, then template's defaultValue
        initialData[field.key] =
          userCard.data[field.key] ?? field.defaultValue;
      });
      setFormData(initialData);
    }
  }, [userCard, fieldsAsArray]);

  // SVG Render Logic
  useEffect(() => {
    if (!template) return;

    let svg = template.svgContent;
    Object.keys(formData).forEach((key) => {
      const value = formData[key];
      const regex = new RegExp(`{{${key}}}`, "g");
      svg = svg.replace(regex, String(value));
    });

    setGeneratedSvg(svg);
  }, [formData, template]);

  const handleInputChange = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };
  
  const handleSaveChanges = () => {
    updateUser({ data: formData });
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedSvg);
    alert("SVG code copied to clipboard!");
  };

  const handleResetToDefaults = () => {
    const initialData: Record<string, any> = {};
    fieldsAsArray.forEach((field: any) => {
      initialData[field.key] = field.defaultValue;
    });
    setFormData(initialData);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError || !userCard || !template) {
    return <div>Error loading card.</div>;
  }

  return (
    <div className="h-screen flex flex-col bg-[#0B1121] text-gray-100 overflow-hidden font-sans">
      <EditorHeader
        template={template}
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
        <PreviewArea
          generatedSvg={generatedSvg}
          onCopyCode={handleCopyCode}
        />
      </div>
    </div>
  );
}