import { transport } from "@/shared/transport";
import type { QueryMethod } from "@/shared/types";
import type { GetTestResultsResponse, SaveTestMethodPayload } from "./types";

export const getTestResultsMethod: QueryMethod<
    string,
    GetTestResultsResponse
> = (id) => transport.get(`/session-service/tests/${id}/guests`);

export const saveTestMethod: QueryMethod<SaveTestMethodPayload, void> = (data) =>
    transport.post("/methodology-service/tests", data);
