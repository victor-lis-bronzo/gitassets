export function Nav({ children }: { children: React.ReactNode }) {
  return (
    <nav className="flex gap-8 text-gray-400 items-center">{children}</nav>
  );
}