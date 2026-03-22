import type { FC } from "react";
import { Input } from "@/shared/shadcn/components/ui/input";
import styles from "./styles.module.scss";
import type { QuestionRendererProps } from "../../model/types";


export const NumberQuestion: FC<QuestionRendererProps> = ({ question, onChange }) => {
  return (
    <Input
      className={styles.input}
      type="number"
      placeholder={question.anwer ?? "Введите число"}
      onChange={(e) => onChange?.(e, question)}
    />
  );
};
