import type { FC } from "react";
import type { QuestionI } from "@/shared/types/question.types";
import { Textarea } from "@/shared/shadcn/components/ui/textarea";
import styles from "./styles.module.scss";
import type { QuestionRendererProps } from "../../model/types";

export const TextAreaQuestion: FC<QuestionRendererProps> = ({ question, onChange }) => {
  return (
    <Textarea
      className={styles.textarea}
      placeholder={question.anwer ?? "Введите ответ"}
      onChange={(e) => onChange?.(e, question)}
    />
  );
};
