import { ProfileActions } from "./actions";
import { ProfileAvatar } from "./avatar";
import { ProfileContent } from "./content";
import { ProfileDescription } from "./description";
import { ProfileMeta } from "./meta";
import { ProfileHeaderRoot } from "./root";
import { ProfileTitle } from "./title";

export const ProfileHeader = {
  Root: ProfileHeaderRoot,
  Avatar: ProfileAvatar,
  Content: ProfileContent,
  Title: ProfileTitle,
  Description: ProfileDescription,
  Meta: ProfileMeta,
  Actions: ProfileActions,
};
