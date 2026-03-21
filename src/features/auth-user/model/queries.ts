import { useMutation, useQuery } from "@tanstack/react-query";
import { checkGuestLinkMethod, registerGuestMethod } from "./api";

export const useCheckGuestLinkQuery = (token: string) => {
  return useQuery({
    queryKey: ["guest-link", token],
    queryFn: () => checkGuestLinkMethod(token),
    select: (data) => data.data,
    retry: false,
    refetchOnWindowFocus: false,
  });
};

export const useRegisterGuestMutation = () => {
  return useMutation({
    mutationFn: registerGuestMethod,
  });
};
