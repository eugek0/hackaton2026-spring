import { useState, type FC } from "react";
import type { QuestionI } from "@/shared/types/question.types";
import { Slider } from "@/shared/shadcn";
import styles from "./styles.module.scss";

export interface SliderQuestionProps {
  question: QuestionI;
}

export const SliderQuestion: FC<SliderQuestionProps> = () => {
  const [value, setValue] = useState([5]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.value}>{value[0]}</span>
      </div>

      <Slider
        value={value}
        min={1}
        max={10}
        step={1}
        onValueChange={setValue}
      />
    </div>
  );
};
