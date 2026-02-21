"use client";

import React, { useRef, useState, useEffect } from "react";
import { STEPS } from "../data/steps";
import { DocsHeader } from "./header";
import { DocsContent } from "./content";
import { DocsStepItem } from "./step-item";
import { DocsVisuals } from "./visuals";

export function DocsRoot() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const stepElements = document.querySelectorAll(".step-item");
      stepElements.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
          setActiveStep(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6 py-24">
        <DocsHeader
          title={
            <>
              Como funciona o{" "}
              <strong className="text-white">
                Git <span className="text-primary">Assets</span>
              </strong>
              ?
            </>
          }
          description="Transforme seus repositórios em vitrines profissionais em apenas 5 passos simples."
        />

        <DocsContent ref={containerRef}>
          <div className="w-full lg:w-1/2 space-y-32 pb-32">
            {STEPS.map((step, index) => (
              <DocsStepItem
                key={step.id}
                {...step}
                isActive={activeStep === index}
                index={index}
              />
            ))}
          </div>

          <DocsVisuals steps={STEPS} activeStep={activeStep} />
        </DocsContent>
      </div>
    </div>
  );
}
