import React from "react";

interface DocsHeaderProps {
  title: React.ReactNode;
  description: string;
}

export function DocsHeader({ title, description }: DocsHeaderProps) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-24">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-300">
        {title}
      </h1>
      <p className="text-lg text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
