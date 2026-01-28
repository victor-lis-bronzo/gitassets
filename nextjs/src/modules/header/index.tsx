import { Root } from "./components/root";
import { Logo, Nav } from "./components/elements";
import { Group } from "./components/elements/group";
import { Signed, Unsigned } from "./components/elements/action";

export const Header = {
  Root: Root,
  Logo: Logo,
  Nav: Nav,
  Action: {
    Signed: Signed,
    Unsigned: Unsigned,
  },
  Group: Group,
};
