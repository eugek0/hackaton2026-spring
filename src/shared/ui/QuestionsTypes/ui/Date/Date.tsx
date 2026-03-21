import type { FC } from "react";
import type { QuestionI } from "@/shared/types/question.types";
import { Input } from "@/shared/shadcn/components/ui/input";
import styles from "./styles.module.scss";

export interface DateQuestionProps {
  question: QuestionI;
}

export const DateQuestion: FC<DateQuestionProps> = ({ question }) => {
  return (
    <Input
      className={styles.input}
      type="date"
      placeholder={question.anwer ?? "Выберите дату"}
      min="1900-01-01"
      max="2099-12-31"
    />
  );
};
