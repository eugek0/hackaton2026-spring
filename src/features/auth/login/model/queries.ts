import { useMutation } from "@tanstack/react-query";
import { loginMethod } from "./api";

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: loginMethod,
  });
};
