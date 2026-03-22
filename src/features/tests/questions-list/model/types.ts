import type { QuestionAnswer } from "@/entities/test/model/types";
import type {
    QuestionI,
    QuestionMetriksI,
    QuestionOptionI,
    QuestionType,
} from "@/shared/types/question.types";
import type { LucideIcon } from "lucide-react";

export interface QuestionListItem {
    name: string;
    type: QuestionType;
    icon: LucideIcon;
}
export interface QuestionListItemProps {
    icon: LucideIcon;
    name: string;
    type: QuestionType;
}

export type QuestionSearchForm = {
    search: string;
};

export interface QuestionState {
    questionList: QuestionI[];
    selectedQuestion: QuestionI | null;
    testTitle: string | null
    answers: QuestionAnswer[]
}

export interface QuestionStoreActions {
    addQuestion: (question: QuestionI) => void;
    selectQuestion: (id: QuestionI) => void;
    updateSelectedQuestion: (data: Partial<QuestionI>) => void;
    addOption: () => void;
    removeOption: (id: string) => void;
    updateSelectedOption: (id: string, data: Partial<QuestionOptionI>) => void;
    addMetric: (optionId: string, data: Partial<QuestionMetriksI>,) => void;
    removeMetric: (optionId: string, metricId: string) => void;
    updateMetric: (
        optionId: string,
        metricId: string,
        data: Partial<QuestionMetriksI>,
    ) => void;
    deleteQuestion: (id: string) => void
    setTestTitle: (title: string) => void
    setQuestionList: (questions: QuestionI[]) => void
    addAnswer: (answer: QuestionAnswer) => void
}

export interface QuestionStore extends QuestionStoreActions, QuestionState {}

export interface PropertiesSettingsForm {
    textQuestion: string;
    isRequired: boolean;
}

export type MetrikType = 'average' | 'ai' | 'correlation' | 'sum'

export interface AddMetrikForm {
    optionId: string;
    text: string;
    value: number;
    type: MetrikType
}

export interface MetrikList {
    type: MetrikType
    label: string
}