import type { LucideIcon } from "lucide-react";

export interface QuestionListItem {
    name: string;
    type: QuestionType;
    icon: LucideIcon;
}

export interface QuestionI {
    order: number;
    text: string;
    type: QuestionType;
    options?: QuestionOptionI;
    anwer?: string;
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
    | "color"
    | "slider";

export interface QuestionOptionI {
    text: string;
    metriks: QuestionMetriksI[];
}

export interface QuestionMetriksI {
    text: string;
    value: number;
}

export interface QuestionListItemProps {
    icon: LucideIcon
    name: string
}

export type QuestionSearchForm = {
    search: string;
};