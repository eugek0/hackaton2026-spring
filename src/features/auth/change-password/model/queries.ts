import { useMutation } from "@tanstack/react-query";
import { changePasswordMutation } from "./api";

export const useChangePasswordMutation = () => {
  return useMutation({
    mutationFn: changePasswordMutation,
  });
};
