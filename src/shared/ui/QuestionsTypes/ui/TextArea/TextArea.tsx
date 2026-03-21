import type { FC } from "react";
import type { QuestionI } from "@/shared/types/question.types";
import { Textarea } from "@/shared/shadcn/components/ui/textarea";
import styles from "./styles.module.scss";

export interface TextAreaQuestionProps {
  question: QuestionI;
}

export const TextAreaQuestion: FC<TextAreaQuestionProps> = ({ question }) => {
  return (
    <Textarea
      className={styles.textarea}
      placeholder={question.anwer ?? "Введите ответ"}
    />
  );
};
