import { LayoutWrapper } from "@/components/layout-wrapper";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LayoutWrapper>{children}</LayoutWrapper>;
}
