import type { FC } from "react";
import styles from "./styles.module.scss";
import { Input } from "@/shared/shadcn/components/ui/input";
import type { QuestionRendererProps } from "../../model/types";

export const TextQuestion: FC<QuestionRendererProps> = ({ question, onChange }) => {
  return (
    <Input
      className={styles.input}
      onChange={(e) => onChange?.(e, question)}
      placeholder={question.anwer ?? "Введите ответ"}
    />
  );
};
