import type { FC } from "react";
import type { QuestionI } from "@/shared/types/question.types";
import { DatePicker } from "@/shared/ui/DatePicker/DatePicker";
import styles from "./styles.module.scss";

export interface DateQuestionProps {
  question: QuestionI;
}

export const DateQuestion: FC<DateQuestionProps> = () => {
  return (
    <div className={styles.container}>
      <DatePicker />
    </div>
  );
};
