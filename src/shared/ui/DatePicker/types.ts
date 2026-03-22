import type { QuestionI } from "@/shared/types/question.types";

export interface DatePickerProps {
  value?: Date | null;
  question?: QuestionI
  onChange?: (value?: Date | null) => void | (e: any, question: QuestionI) => void;
}
