import type { QuestionI, QuestionType } from "@/shared/types/question.types";
import type { LucideIcon } from "lucide-react";

export interface QuestionListItem {
  name: string;
  type: QuestionType;
  icon: LucideIcon;
}
export interface QuestionListItemProps {
    icon: LucideIcon
    name: string
    type: QuestionType
}

export type QuestionSearchForm = {
  search: string;
};

export interface QuestionState {
    questionList: QuestionI[]
    selectedQuestion: QuestionI | null
}

export interface QuestionStoreActions {
    addQuestion: (question: QuestionI) => void
    selectQuestion: (id: QuestionI) => void 
    updateSelectedQuestion: (data: Partial<QuestionI>) => void;
}

export interface QuestionStore extends QuestionStoreActions, QuestionState {}

export interface PropertiesSettingsForm {
  textQuestion: string
  isRequired: boolean
}