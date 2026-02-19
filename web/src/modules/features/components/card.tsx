import { cn } from "@/lib/utils";
import { FeatureCardProps } from "../_types/features";
import Link from "next/link";

export function Card({
  icon: Icon,
  title,
  description,
  className,
  href,
}: FeatureCardProps) {
  const containerClasses = cn(
    "group relative flex flex-col gap-4 p-8 rounded-2xl",
    "bg-[#151525]/60 border border-white/5",
    "hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5",
    href && "cursor-pointer",
    className,
  );

  const content = (
    <>
      <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-colors duration-300">
        <Icon className="size-6 text-primary" />
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-white group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
          {description}
        </p>
      </div>

      <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={containerClasses}>
        {content}
      </Link>
    );
  }

  return <div className={containerClasses}>{content}</div>;
}
