import { ReactNode, ElementType } from "react";

export type FeaturesBaseProps = {
  children: ReactNode;
  className?: string;
};

export type FeatureCardProps = {
  icon: ElementType;
  title: string;
  description: string;
  className?: string;
  href?: string;
};