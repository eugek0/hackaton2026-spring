import type { FC } from "react";
import type { QuestionRendererProps } from "../../model/types";
import { QuestionDescription } from "../QuestionDescription/QuestionDescription";
import { QuestionAnswer } from "../QuestionAnswer/QuestionAnswer";
import styles from "./styles.module.scss";

export const QuestionCard: FC<QuestionRendererProps> = ({ question }) => {
  return (
    <section className={styles.container}>
      <QuestionDescription question={question} />
      <QuestionAnswer question={question} />
    </section>
  );
};
