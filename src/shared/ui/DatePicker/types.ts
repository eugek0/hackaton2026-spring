import type { QuestionI } from "@/shared/types/question.types";

export interface DatePickerProps {
  value?: Date;
  question?: QuestionI
  onChange?: (value?: Date) => void | (e: any, question: QuestionI) => void;
}
