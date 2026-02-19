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
    <div className="hidden lg:block w-1/2 relative">
      <div className="sticky top-32 aspect-video bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            // @ts-ignore
            // @ts-nocheck
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{
              opacity: activeStep === index ? 1 : 0,
              scale: activeStep === index ? 1 : 0.95,
              y: activeStep === index ? 0 : 10,
              zIndex: activeStep === index ? 10 : 0,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="w-full h-full relative">
              {/* <div
                className={cn(
                  "absolute inset-0 opacity-10 blur-3xl",
                  step.color.replace("text-", "bg-"),
                )}
              /> */}

              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                {/* <span className="absolute top-4 text-muted-foreground mb-8 text-sm font-mono uppercase tracking-widest flex items-center gap-2">
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full",
                      step.color.split(" ")[0],
                    )}
                  />
                  Preview da Etapa
                </span> */}

                <div className="flex items-center justify-center gap-2 w-full">
                  <div
                    className={cn(
                      "bg-black/40 rounded-xl border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-sm relative group",
                      // "p-10 aspect-square",
                      "h-full px-3",
                    )}
                  >
                    <div
                      className={cn(
                        "absolute inset-0 opacity-10 transition-opacity group-hover:opacity-20",
                        step.color.split(" ")[0],
                      )}
                    />
                    <step.icon
                      size={56}
                      className={cn(
                        "opacity-60 drop-shadow-2xl",
                        step.color.split(" ")[1],
                      )}
                    />
                  </div>

                  <div className="flex-1 aspect-video bg-black/40 rounded-xl border border-white/10 overflow-hidden shadow-2xl backdrop-blur-sm relative group">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-contain group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                    />
                    {/* <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" /> */}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}