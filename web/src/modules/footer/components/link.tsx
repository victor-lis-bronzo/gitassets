import { cn } from "@/lib/utils";
import Link, { LinkProps } from "next/link"; // Usando next/link
import { AnchorHTMLAttributes, forwardRef } from "react";

type FooterLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & LinkProps;

const FooterLink = forwardRef<HTMLAnchorElement, FooterLinkProps>(
  ({ className, href, ...props }, ref) => {
    return (
      <Link
        ref={ref}
        href={href}
        className={cn(
          "text-sm text-muted-foreground transition-colors hover:text-foreground",
          className,
        )}
        {...props}
      />
    );
  },
);
FooterLink.displayName = "FooterLink";

export { FooterLink };
