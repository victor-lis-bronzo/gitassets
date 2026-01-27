import { cn } from "@/lib/utils";

export function Action({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "bg-[#2DDC84] text-black px-5 py-2 rounded-md font-semibold hover:bg-[#25b36b] cursor-pointer transition-colors",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
