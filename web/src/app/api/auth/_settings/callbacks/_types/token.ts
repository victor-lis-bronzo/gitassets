import { UserType } from "@gitassets/packages";

export type TokenType = UserType & {
  sub: UserType["id"];
  accessToken: string;
  iat: number;
  exp: number;
  jti: string;
};
