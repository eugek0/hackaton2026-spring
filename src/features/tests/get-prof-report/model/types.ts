import type { QuestionI } from "@/shared/types/question.types";

/* eslint-disable @typescript-eslint/no-explicit-any */

export type GetReportPayload = any;

// export type GetReportPayload {
//   report_type: "psychologist" | "client";
//   ai_analitik: boolean;
//   personal_information: Profile;
//   metriks_calculation: {
//     text: string;
//     value: string;
//   }[];
//   test_id: string;
//   answers: Record<string, any>[];
// }
//
// export interface GetReportResponseBase64 {
//   filename: string;
//   docx_base64: string;
// }

export type GetReportResponseBase64 = any;

// export interface GetReportResponseHtml {
//   html: string;
// }

export type GetReportResponseHtml = any;

export interface GetTestResponse {
  questions: QuestionI[]
  title: string
}