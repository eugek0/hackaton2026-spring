import { transport } from "@/shared/transport";
import type { MutationMethod, QueryMethod } from "@/shared/types";
import type {
  GetReportPayload,
  GetTestResponse,
  GetReportResponseBase64,
  GetReportResponseHtml,
} from "./types";

export const getHtmlReportMethod: MutationMethod<
  GetReportPayload,
  GetReportResponseHtml
> = (payload) => transport.post("/reports/v1/reports/generate/html", payload);

export const getDocxReportMethod: MutationMethod<
  GetReportPayload,
  GetReportResponseBase64
> = (payload) => transport.post("/reports/v1/reports/generate/docx", payload);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getJson: MutationMethod<any, any> = (payload) =>
  transport.post("/reports/v1/reports/generate/json", payload);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getMetricBlocks: QueryMethod<void, any> = () =>
  transport.get("/reports/v1/report-blocks");

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getTestMethod: QueryMethod<string, any> = (id) =>
  transport.get(`/methodology-service/tests/${id}`);

export const getMetricsCalcs: QueryMethod<string, void> = (id) =>
  transport.get(`/methodology-service/tests/${id}/metrics`);
