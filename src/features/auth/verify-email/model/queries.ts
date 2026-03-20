import { useMutation } from "@tanstack/react-query";
import { verifyLoginEmailMethod, verifyRegisterEmailMethod } from "./api";

export const useVerifyRegisterEmailMutation = () => {
  return useMutation({
    mutationFn: verifyRegisterEmailMethod,
  });
};

export const useVerifyLoginEmailMutation = () => {
  return useMutation({
    mutationFn: verifyLoginEmailMethod,
  });
};
