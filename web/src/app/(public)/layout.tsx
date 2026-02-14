import { LayoutWrapper } from "@/components/layout-wrapper";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LayoutWrapper>{children}</LayoutWrapper>;
}
