import { transport } from "@/shared/transport";
import type { MutationMethod, QueryMethod } from "@/shared/types";
import type {
  GetReportPayload,
  GetReportResponseBase64,
  GetReportResponseHtml,
} from "./types";

export const getHtmlReportMethod: MutationMethod<
  GetReportPayload,
  GetReportResponseHtml
> = (payload) =>
  transport.post("/reports/v1/reports/v1/reports/generate/html", payload);

export const getDocxReportMethod: MutationMethod<
  GetReportPayload,
  GetReportResponseBase64
> = (payload) =>
  transport.post("/reports/v1/reports/v1/reports/generate/docx", payload);

export const getMetricBlocks: QueryMethod<void, void> = () =>
  transport.get("/reports/v1/report-blocks");

export const getTestMethod: QueryMethod<string, void> = (id) =>
  transport.get(`/methodology-service/tests/${id}`);

export const getMetricsCalcs: QueryMethod<string, void> = (id) =>
  transport.get(`/methodology-service/tests/${id}/metrics`);
