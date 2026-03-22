import { useQuery } from "@tanstack/react-query";
import { getTestResultsMethod } from "./api";

export const useGetTestResultsQuery = (id: string) => {
  return useQuery({
    queryFn: () => getTestResultsMethod(id),
    queryKey: ["results", id],
    select: (data) => data.data,
    gcTime: 5 * 60_000,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
};
