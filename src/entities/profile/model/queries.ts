import { useQuery } from "@tanstack/react-query";
import { getProfileMethod } from "./api";
import { getProfileById } from "./api";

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
