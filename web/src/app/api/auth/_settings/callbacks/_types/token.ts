import { UserType } from "@gitcards/packages"

export type TokenType = {
  name: UserType["name"];
  email: UserType["email"];
  sub: UserType["id"];
  accessToken: string;
  user: {
    id: UserType["id"];
    name: UserType["name"];
    email: UserType["email"];
    credits: UserType["credits"];
    role: UserType["role"];
  };
  iat: number;
  exp: number;
  jti: string;
};
