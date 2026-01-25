import { UserRoleType } from "@gitcards/packages/schemas/user/user-role";
import { FastifyReply, FastifyRequest } from "fastify";

export function verifyUserType(allowedTypes: UserRoleType[]) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const userType = request.user?.role;
    // console.log(`Verifying user type: ${userType}`);

    if (!userType || !allowedTypes.includes(userType)) {
      return reply
        .status(403)
        .send({ error: "Acesso negado. Permissão insuficiente." });
    }
  };
}
