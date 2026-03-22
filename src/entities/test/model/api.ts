import { transport } from "@/shared/transport";
import type { QueryMethod } from "@/shared/types";
import type { GetTestResultsResponse } from "./types";

export const getTestResultsMethod: QueryMethod<
  string,
  GetTestResultsResponse
> = (id) => transport.get(`/session-service/tests/${id}/guests`);
