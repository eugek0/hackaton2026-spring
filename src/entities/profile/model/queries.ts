import { useQuery, useMutation } from "@tanstack/react-query";
import { createUserMethod, getProfileById, getProfileMethod, getUsersMethod } from "./api";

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

export const useGetProfileByIdQuery = (id: string) => {
  return useQuery({
    queryFn: () => getProfileById(id),
    select: (data) => data.data?.user,
    queryKey: ["profile", id],
    gcTime: 5 * 60_000,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
};
