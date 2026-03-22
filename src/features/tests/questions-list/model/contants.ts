import {
    CalendarFold,
    CircleDot,
    CircleQuestionMark,
    LineDotRightHorizontal,
    Sigma,
    SlidersHorizontal,
    SquareCheckBig,
    TextAlignJustify,
    Type,
} from "lucide-react";
import type { MetrikList, QuestionListItem } from "./types";
import type { QuestionType } from "@/shared/types/question.types";

export const QUESTION_LIST: QuestionListItem[] = [
    {
        type: "text",
        name: "Текстовый ответ",
        icon: Type,
    },
    {
        type: "textArea",
        name: "Многострочный ответ",
        icon: TextAlignJustify,
    },
    {
        type: "singleChoice",
        name: "Один из списка",
        icon: CircleDot,
    },
    {
        type: "multipleChoice",
        name: "Множественный выбор",
        icon: SquareCheckBig,
    },
    {
        type: "yesno",
        name: "Да/Нет",
        icon: CircleQuestionMark,
    },
    {
        type: "number",
        name: "Числовой ответ",
        icon: Sigma,
    },
    {
        type: "slider",
        name: "Диапозон",
        icon: LineDotRightHorizontal,
    },
    {
        type: "date",
        name: "Выбор даты / времени",
        icon: CalendarFold,
    },
    {
        type: "ratingScale",
        name: "Шкала",
        icon: SlidersHorizontal,
    },
];

export const QUESTION_WITH_OPTIONS: QuestionType[] = [
    "multipleChoice",
    "singleChoice",
    "ratingScale",
];

export const FORMUL_TYPE: MetrikList[] = [
    {
        type: "ai",
        label: "ИИ",
    },
    {
        type: "average",
        label: "Среднее",
    },
    {
        type: "correlation",
        label: "Корреляция",
    },
    {
        type: "sum",
        label: "Сумма",
    },
];
