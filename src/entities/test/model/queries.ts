import { useMutation, useQuery } from "@tanstack/react-query";
import {
    getAllTests,
    getTestResultsMethod,
    getTokenMethod,
    savePermission,
    saveTestMethod,
} from "./api";
import type { SavePermissionPayload, SaveTestMethodPayload } from "./types";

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

export const useSaveTestMutation = () => {
    return useMutation({
        mutationFn: (data: SaveTestMethodPayload) => saveTestMethod(data),
    });
};

export const useGetAllTestsQuery = () => {
    return useQuery({
        queryFn: () => getAllTests(),
        queryKey: ["allTests"],
        select: (data) => data.data,
        gcTime: 5 * 60_000,
        staleTime: 60_000,
        refetchOnWindowFocus: false,
        retry: false,
    });
};

export const useGetTokenMutation = () => {
    return useMutation({
        mutationFn: (testId: string) => getTokenMethod({ test_id: testId }),
    });
};

export const useSavePermission = () => {
    return useMutation({
        mutationFn: (data: SavePermissionPayload) => savePermission(data)
    })
}
