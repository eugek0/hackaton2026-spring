import type { FC } from "react";
import type { QuestionI } from "@/shared/types/question.types";
import { Checkbox, Label } from "@/shared/shadcn";
import styles from "./styles.module.scss";

export interface MultipleChoiceQuestionProps {
  question: QuestionI;
}

export const MultipleChoiceQuestion: FC<MultipleChoiceQuestionProps> = ({
  question,
}) => {
  return (
    <div className={styles.container}>
      {question.options?.map((option, index) => {
        const id = `multiple-choice-${question.order}-${index}`;

        return (
          <div key={option.text} className={styles.option}>
            <Checkbox id={id} className={styles.checkbox} />
            <Label htmlFor={id} className={styles.optionLabel}>
              {option.text}
            </Label>
          </div>
        );
      })}
    </div>
  );
};
