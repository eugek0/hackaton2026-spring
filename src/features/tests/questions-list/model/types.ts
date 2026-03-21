import type { QuestionType } from "@/shared/types/question.types";
import type { LucideIcon } from "lucide-react";

export interface QuestionListItem {
  name: string;
  type: QuestionType;
  icon: LucideIcon;
}

export interface QuestionListItemProps {
  icon: LucideIcon;
  name: string;
}

export type QuestionSearchForm = {
  search: string;
};
