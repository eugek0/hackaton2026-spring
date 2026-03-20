import { useMutation } from "@tanstack/react-query";
import { registerMethod } from "./api";

export const useRegisterMutation = () => {
  return useMutation({
    mutationFn: registerMethod,
  });
};
