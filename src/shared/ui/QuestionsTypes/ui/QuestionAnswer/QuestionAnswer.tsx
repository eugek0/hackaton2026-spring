import type { FC } from "react";
import type { QuestionRendererProps } from "../../model/types";
import { TextQuestion } from "../Text/Text";
import { TextAreaQuestion } from "../TextArea/TextArea";
import { DateQuestion } from "../Date/Date";

export const QuestionAnswer: FC<QuestionRendererProps> = ({ question }) => {
  switch (question.type) {
    case "text":
      return <TextQuestion question={question} />;
    case "textArea":
      return <TextAreaQuestion question={question} />;
    case "date":
      return <DateQuestion question={question} />;

    default:
      return <div>Тип вопроса пока не реализован</div>;
  }
};
