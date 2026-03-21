import { useMutation, useQuery } from "@tanstack/react-query";
import { createUserMethod, getProfileMethod, getUsersMethod } from "./api";

export const useGetProfileQuery = () => {
  return useQuery({
    queryFn: () => getProfileMethod(),
    select: (data) => data.data?.user,
    queryKey: ["profile"],
    gcTime: 5 * 60_000,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
};

export const useGetUsersQuery = () => {
  return useQuery({
    queryFn: () => getUsersMethod(),
    select: (data) => data.data,
    queryKey: ["users"],
    gcTime: 5 * 60_000,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
};

export const useCreateUserMutation = () => {
  return useMutation({
    mutationFn: createUserMethod,
  })
}
