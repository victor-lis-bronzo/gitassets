"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/config/api/client";
import { UpdateProfileType, ProfileResponseType } from "@schemas/user";
import { useSession } from "next-auth/react";

type UpdateProfilePayload = UpdateProfileType & { code: string };

export const updateProfileFn = async (data: UpdateProfilePayload) => {
  const response = await api.patch<ProfileResponseType>("/users/profile", data);
  return response.data;
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const { update: updateSession } = useSession();

  return useMutation({
    mutationFn: updateProfileFn,
    onSuccess: async (data) => {
      await updateSession();
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Profile updated successfully!");
    },
    onError: (error: any) => {
      const errorMessage =
        error.response?.data?.message || "An unexpected error occurred.";
      toast.error(errorMessage);
    },
  });
};
