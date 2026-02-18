import { LinkProps } from "next/link";

export type GenericProps = {
  children: React.ReactNode;
  className?: string;
}

export type PageHeaderBackLinkProps = LinkProps & {
  children: React.ReactNode;
  className?: string;
}
