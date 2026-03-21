import type { FC } from "react";
import type { QuestionI } from "@/shared/types/question.types";
import { Input } from "@/shared/shadcn/components/ui/input";
import styles from "./styles.module.scss";

export interface NumberQuestionProps {
  question: QuestionI;
}

export const NumberQuestion: FC<NumberQuestionProps> = ({ question }) => {
  return (
    <Input
      className={styles.input}
      type="number"
      placeholder={question.anwer ?? "Введите число"}
    />
  );
};
