import { transport } from "@/shared/transport";
import type { QueryMethod } from "@/shared/types";
import type { GetTestResultsResponse, GetTokenPayload, GetTokenResponse, SavePermissionPayload, SaveTestMethodPayload, SaveTestMethodResponse, TestListItem } from "./types";

export const getTestResultsMethod: QueryMethod<
    string,
    GetTestResultsResponse
> = (id) => transport.get(`/session-service/tests/${id}/guests`);

export const saveTestMethod: QueryMethod<SaveTestMethodPayload, SaveTestMethodResponse> = (data) =>
    transport.post("/methodology-service/tests", data);

export const getAllTests: QueryMethod<void, TestListItem[]> = () => transport.get('/methodology-service/tests')

export const getTokenMethod: QueryMethod<GetTokenPayload, GetTokenResponse> = (data) => transport.post('/session-service/links', data)

export const savePermission: QueryMethod<SavePermissionPayload, void> = (data) => transport.post('/methodology-service/submissions', data)