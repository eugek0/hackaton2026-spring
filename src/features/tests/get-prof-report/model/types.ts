/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Profile } from "@/entities/profile/model/types";

export interface GetReportPayload {
  report_type: "psychologist" | "client";
  ai_analitik: boolean;
  personal_information: Profile;
  metriks_calculation: {
    text: string;
    value: string;
  }[];
  test_id: string;
  answer: Record<string, any>;
}

export interface GetReportResponseBase64 {
  filename: string;
  docx_base64: string;
}

export interface GetReportResponseHtml {
  html: string;
}
