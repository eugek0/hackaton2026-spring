import { useMutation } from "@tanstack/react-query";
import { requestPasswordChangeMethod } from "./api";

export const useRequestPasswordChangeMutation = () => {
  return useMutation({
    mutationFn: requestPasswordChangeMethod,
  });
};
