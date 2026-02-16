import { UserRoleType } from "@gitcards/packages"
import { Session } from "next-auth";

export const isAuthorized = (user: Session["user"], allowedRoles: UserRoleType[] = ["ADMIN"]) => {
  return allowedRoles.includes(user.role as UserRoleType);
}