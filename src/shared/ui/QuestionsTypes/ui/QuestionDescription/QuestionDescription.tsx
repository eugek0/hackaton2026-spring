import type { FC } from "react";
import type { QuestionRendererProps } from "../../model/types";
import styles from "./styles.module.scss";

export const QuestionDescription: FC<QuestionRendererProps> = ({
  question,
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.meta}>
        <span className={styles.order}>
          {String(question.order).padStart(2, "0")}
        </span>
        <span className={styles.badge}>{question.type}</span>
      </div>

      <h3 className={styles.title}>{question.text}</h3>
    </div>
  );
};
