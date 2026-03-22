import type { QuestionI } from "@/shared/types/question.types";

export interface GetProfReportPayload {
  id: string;
  ai_analitik: boolean;
}

export interface GetTestResponse {
  questions: QuestionI[]
  title: string
}