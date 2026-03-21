import { useState, type FC } from "react";
import type { QuestionI } from "@/shared/types/question.types";
import { Label, RadioGroup, RadioGroupItem } from "@/shared/shadcn";
import styles from "./styles.module.scss";

export interface RatingScaleQuestionProps {
  question: QuestionI;
}

export const RatingScaleQuestion: FC<RatingScaleQuestionProps> = ({
  question,
}) => {
  const [value, setValue] = useState("");

  const scale = [1, 2, 3, 4, 5];

  return (
    <div className={styles.container}>
      <RadioGroup
        value={value}
        onValueChange={setValue}
        className={styles.scale}
      >
        {scale.map((item) => {
          const id = `rating-scale-${question.order}-${item}`;

          return (
            <div key={item} className={styles.scaleItem}>
              <RadioGroupItem
                value={String(item)}
                id={id}
                className={styles.radio}
              />
              <Label htmlFor={id} className={styles.label}>
                {item}
              </Label>
            </div>
          );
        })}
      </RadioGroup>
    </div>
  );
};
