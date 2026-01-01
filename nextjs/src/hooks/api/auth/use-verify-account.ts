import { useMutation } from "@tanstack/react-query";
import api from "@/config/api/client";
import { z } from "zod";

const VerifyAccountSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6),
});

type VerifyAccountData = z.infer<typeof VerifyAccountSchema>;

const verifyAccount = async (data: VerifyAccountData) => {
  const response = await api.post("/auth/verify-account", data);
  return response.data;
};

export const useVerifyAccountMutation = () => {
  return useMutation({
    mutationFn: verifyAccount,
  });
};
