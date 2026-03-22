import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getMetricBlocks,
  getDocxReportMethod,
  getHtmlReportMethod,
  getTestMethod,
  getMetricsCalcs,
  getJson,
} from "./api";

export const useGetProfHtmlReportMutation = () => {
  return useMutation({
    mutationFn: getHtmlReportMethod,
  });
};

export const useGetProfDocxReportMutation = () => {
  return useMutation({
    mutationFn: getDocxReportMethod,
  });
};

export const useGetJsonMutation = () => {
  return useMutation({
    mutationFn: getJson,
  });
};

export const useGetReportBlocksQuery = () => {
  return useQuery({
    queryFn: () => getMetricBlocks(),
    queryKey: ["metric-blocks"],
    select: (data) => data.data,
    gcTime: 5 * 60_000,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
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

export const useGetMetricsCalcsQuery = (id: string) => {
  return useQuery({
    queryFn: () => getMetricsCalcs(id),
    queryKey: ["metric-calcs", id],
    select: (data) => data.data,
    gcTime: 5 * 60_000,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
};
