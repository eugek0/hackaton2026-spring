import type { FC } from "react";
import type { QuestionRendererProps } from "../../model/types";

export const QuestionDescription: FC<QuestionRendererProps> = ({
  question,
}) => {
  return (
    <div>
      <div>
        <span>{String(question.order).padStart(2, "0")}</span>
        <span>{question.type}</span>
      </div>

      <h3>{question.text}</h3>
    </div>
  );
};
