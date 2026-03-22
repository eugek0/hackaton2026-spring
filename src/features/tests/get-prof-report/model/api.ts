import { transport } from "@/shared/transport";
import type { MutationMethod, QueryMethod } from "@/shared/types";
import type { GetProfReportPayload, GetTestResponse } from "./types";

export const getProfReportMethod: MutationMethod<GetProfReportPayload, void> = (
  payload,
) => transport.get(`/reports/v1/reports/${payload.id}/html`);

export const getTestMethod: QueryMethod<string, GetTestResponse> = (id) =>
  transport.get(`/methodology-service/tests/${id}`);
