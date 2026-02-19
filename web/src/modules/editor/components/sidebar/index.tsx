import { EditorSidebar } from "./root";
import { SidebarHeader } from "./header";
import { SidebarContent } from "./content";
import { SidebarFooter } from "./footer";

export const Sidebar = Object.assign(EditorSidebar, {
  Header: SidebarHeader,
  Content: SidebarContent,
  Footer: SidebarFooter,
});
