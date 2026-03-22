import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  blockUserMethod,
  createUserMethod,
  getProfileById,
  getProfileMethod,
  getUsersMethod,
} from "./api";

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
  const query = useQueryClient();

  return useMutation({
    mutationFn: createUserMethod,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["users"] });
    },
  });
};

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

export const useBlockUserMutation = () => {
  const query = useQueryClient();

  return useMutation({
    mutationFn: blockUserMethod,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["users"] });
    },
  });
};
