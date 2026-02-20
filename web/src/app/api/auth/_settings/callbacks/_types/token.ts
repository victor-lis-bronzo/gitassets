import { UserType } from "@gitassets/packages";

export type TokenType = {
  sub: UserType["id"];
  accessToken: string;
  id: UserType["id"];
  name: UserType["name"];
  email: UserType["email"];
  credits: UserType["credits"];
  role: UserType["role"];
  iat: number;
  exp: number;
  jti: string;
};
