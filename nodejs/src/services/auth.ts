import { OperatorRoleType } from "@packages/schemas/_global/operator_types";

type LoginPropsType = {
  id: string;
  name: string;
  type: OperatorRoleType;
};

export class AuthService {
  static async loginInStarCondomine({ username, password }: { username: string; password: string }) {
    const starCondomineUrl = `${process.env.STAR_CONDOMINE_URL}auth` as string;

    console.log("StarCondomine URL:", starCondomineUrl);

    const response = await fetch(starCondomineUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = (await response.json()) as { token: string } | null;
    
    return data?.token;
  }
}
