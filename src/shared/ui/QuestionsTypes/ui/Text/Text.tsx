import type { FC } from "react";
import type { QuestionI } from "@/shared/types/question.types";
import styles from "./styles.module.scss";
import { Input } from "@/shared/shadcn/components/ui/input";

export interface TextQuestionProps {
  question: QuestionI;
}

export const TextQuestion: FC<TextQuestionProps> = ({ question }) => {
  return (
    <Input
      className={styles.input}
      placeholder={question.anwer ?? "Введите ответ"}
    />
  );
};
