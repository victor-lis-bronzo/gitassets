import { EditorRoot } from "./components/root";
import { EditorPreview } from "./components/preview";
import { Sidebar } from "./components/sidebar";
import { useEditor } from "./providers/editor-provider";

export const Editor = {
  Root: EditorRoot,
  Preview: EditorPreview,
  Sidebar: Sidebar,
};

export { useEditor };