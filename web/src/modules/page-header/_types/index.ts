import Link, { LinkProps } from "next/link";
import { ArrowLeft } from "lucide-react";

export type GenericProps = {
  children: React.ReactNode;
  className?: string;
}

export type PageHeaderBackLinkProps extends LinkProps = {
  children: React.ReactNode;
  className?: string;
}
