import { Root } from "./components/root";
import { HeaderCredits, Logo, Nav } from "./components/elements";
import { Group } from "./components/elements/group";
import { Signed, Unsigned } from "./components/elements/action";
import { MenuItem, MenuRoot, MenuSeparator, MenuTrigger, MenuLabel } from "./components/elements/menu";
import { MenuContent } from "./components/elements/menu/content";

export const Header = {
  Root: Root,
  Logo: Logo,
  Nav: Nav,
  Credits: HeaderCredits,
  Action: {
    Signed: Signed,
    Unsigned: Unsigned,
  },
  Group: Group,
  Menu: Object.assign(MenuRoot, {
    Root: MenuRoot,
    Trigger: MenuTrigger,
    Content: MenuContent,
    Item: MenuItem,
    Separator: MenuSeparator,
    Label: MenuLabel,
  }),
};
