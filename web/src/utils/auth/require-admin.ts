import { NotAuthorizedError, UserService } from "@gitassets/core";
import { UserWithoutPasswordType } from "@gitassets/packages";
import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";

/**
 * Returns the current user if they are an admin and throws otherwise.
 *
 * Every server action under `admin/` must call this first: an action can be
 * called from any page, so the path check in `proxy.ts` does not protect it.
 * The role comes from the database because the session token keeps the old role
 * until it is renewed.
 */
export async function requireAdmin(): Promise<UserWithoutPasswordType> {
  const session = await getServerSession(nextAuthOptions);
  const userId = session?.user?.id;

  const user = userId
    ? await UserService.findById(userId).catch(() => null)
    : null;

  if (user?.role !== "ADMIN") {
    throw new NotAuthorizedError("Acesso restrito a administradores.");
  }

  return user;
}
