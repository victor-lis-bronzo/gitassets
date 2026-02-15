import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { StepType } from "../data/steps";

interface DocsVisualsProps {
  steps: StepType[];
  activeStep: number;
}

export function DocsVisuals({ steps, activeStep }: DocsVisualsProps) {
  return (
    <div className="hidden md:block w-1/2 relative">
      <div className="sticky top-32 aspect-video bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            // @ts-ignore
            // @ts-nocheck
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{
              opacity: activeStep === index ? 1 : 0,
              scale: activeStep === index ? 1 : 0.95,
              zIndex: activeStep === index ? 10 : 0,
            }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="w-full h-full relative">
              <div
                className={cn(
                  "absolute inset-0 opacity-20",
                  step.color.replace("text-", "bg-"),
                )}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <span className="text-muted-foreground mb-4 text-sm font-mono uppercase tracking-widest">
                  Visualização da Etapa
                </span>
                
                <div className="w-3/4 aspect-video bg-black/40 rounded-lg border border-white/10 flex items-center justify-center shadow-xl">
                  <step.icon
                    size={48}
                    className={cn("opacity-50", step.color.split(" ")[1])}
                  />
                </div>

                {/* <img src={step.image} className="w-3/4 aspect-video object-contain rounded-lg" /> */}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
