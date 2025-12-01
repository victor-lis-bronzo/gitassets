import { useMutation } from "@tanstack/react-query";
import api from "@/config/api/client";
import { z } from "zod";

const SignUpSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string(),
});

type SignUpData = z.infer<typeof SignUpSchema>;

const signUp = async (data: SignUpData) => {
  const response = await api.post("/auth/sign-up", data);
  return response.data;
};

export const useSignUpMutation = () => {
  return useMutation({
    mutationFn: signUp,
  });
};
