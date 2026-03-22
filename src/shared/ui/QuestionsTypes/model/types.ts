import type { QuestionI } from "@/shared/types/question.types";

export interface QuestionRendererProps {
  question: QuestionI;
}

export interface QuestionCardProps extends Pick<QuestionRendererProps, 'question'> {
  onClick?: (question: QuestionI) => void
  isActive: boolean
}
