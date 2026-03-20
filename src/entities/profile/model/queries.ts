import { useQuery } from "@tanstack/react-query";
import { getProfileMethod } from "./api";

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
