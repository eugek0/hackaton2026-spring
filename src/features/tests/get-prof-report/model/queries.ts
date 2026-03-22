import { useMutation, useQuery } from "@tanstack/react-query";
import { getProfReportMethod, getTestMethod } from "./api";

export const useGetProfReportMutation = () => {
  return useMutation({
    mutationFn: getProfReportMethod,
  });
};

export const useGetTestMethodQuery = (id: string) => {
  return useQuery({
    queryFn: () => getTestMethod(id),
    queryKey: ["test", id],
    select: (data) => data.data,
    gcTime: 5 * 60_000,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
};
