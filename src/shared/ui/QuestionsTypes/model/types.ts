import type { QuestionI } from "@/shared/types/question.types";

export interface QuestionRendererProps {
  question: QuestionI;
  onChange?: (e: any, question: QuestionI) => void
}

export interface QuestionCardProps extends Pick<QuestionRendererProps, 'question' | 'onChange'> {
  onClick?: (question: QuestionI) => void
  isActive?: boolean
}
