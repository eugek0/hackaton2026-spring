import { transport } from "@/shared/transport";
import type { QueryMethod } from "@/shared/types";
import type { GetTestResultsResponse, SaveTestMethodPayload, SaveTestMethodResponse } from "./types";

export const getTestResultsMethod: QueryMethod<
    string,
    GetTestResultsResponse
> = (id) => transport.get(`/session-service/tests/${id}/guests`);

export const saveTestMethod: QueryMethod<SaveTestMethodPayload, SaveTestMethodResponse> = (data) =>
    transport.post("/methodology-service/tests", data);
