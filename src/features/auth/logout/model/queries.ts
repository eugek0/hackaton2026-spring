import { useMutation } from "@tanstack/react-query";
import { logoutMethod } from "./api";
import { logout } from "@/shared/utils";

export const useLogoutMutation = () => {
  return useMutation({
    mutationFn: logoutMethod,
    onSuccess: async () => {
      await logout();
    },
  });
};
