import { useMutation } from "@tanstack/react-query";
import api from "@/config/api/client";
import { SendLoginCodeSchema } from "@schemas/auth/send-login-code";

const sendLoginCode = async (data: SendLoginCodeSchema) => {
  const response = await api.post("/auth/send-login-code", data);
  return response.data;
};

export const useSendLoginCode = () => {
  return useMutation({
    mutationFn: sendLoginCode,
  });
};
