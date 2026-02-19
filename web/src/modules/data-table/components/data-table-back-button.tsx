import Link from 'next/link';
import { CaretLeftIcon } from '@phosphor-icons/react/dist/ssr';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DataTableBackButtonProps } from '../_types';

export function DataTableBackButton({ href, children, className, ...props }: DataTableBackButtonProps) {
  return (
    <Link href={href}>
      <Button variant="link" size="default" className={cn("px-0 mr-2 group", className)} {...props}>
        <CaretLeftIcon size={32} className="group-hover:translate-x-[-4px] transition-transform duration-200" />
        <span className="group-hover:underline duration-200">{children}</span>
      </Button>
    </Link>
  );
}
