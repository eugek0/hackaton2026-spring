import type { MetrikType } from "@/features/tests/questions-list/model/types";

export interface QuestionI {
  order?: number;
  text: string;
  type: QuestionType;
  options?: QuestionOptionI[];
  anwer?: string;
  id: string
  is_required: boolean
}

export type QuestionType =
  | "text"
  | "textArea"
  | "singleChoice"
  | "multipleChoice"
  | "yesno"
  | "number"
  | "date"
  | "ratingScale"
  | "slider";

export interface QuestionOptionI {
  text: string;
  id: string
  metriks: QuestionMetriksI[];
}

export interface QuestionMetriksI {
  id: string;
  text: string;
  value: number;
  type: MetrikType
}
