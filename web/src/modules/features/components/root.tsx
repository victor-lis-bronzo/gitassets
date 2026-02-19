import { cn } from "@/lib/utils";
import { FeaturesBaseProps } from "../_types/features";

export function Root({ children, className }: FeaturesBaseProps) {
  return (
    <section className={cn("w-full py-16 lg:py-24", className)}>
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-12">
        {children}
      </div>
    </section>
  );
}
