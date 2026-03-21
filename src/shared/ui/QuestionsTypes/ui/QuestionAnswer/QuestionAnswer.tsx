import type { FC } from "react";
import type { QuestionRendererProps } from "../../model/types";
import { TextQuestion } from "../Text/Text";
import { TextAreaQuestion } from "../TextArea/TextArea";
import { DateQuestion } from "../Date/Date";
import { MultipleChoiceQuestion } from "../MultipleChoice/MultipleChoice";
import { NumberQuestion } from "../Number/Number";
import { SliderQuestion } from "../Slider/Slider";
import { SingleChoiceQuestion } from "../SingleChoice/SingleChoice";
import { YesnoQuestion } from "../Yesno/Yesno";
import { RatingScaleQuestion } from "../RatingScale/RatingScale";

export const QuestionAnswer: FC<QuestionRendererProps> = ({ question }) => {
  switch (question.type) {
    case "text":
      return <TextQuestion question={question} />;
    case "textArea":
      return <TextAreaQuestion question={question} />;
    case "date":
      return <DateQuestion question={question} />;
    case "multipleChoice":
      return <MultipleChoiceQuestion question={question} />;
    case "number":
      return <NumberQuestion question={question} />;
    case "slider":
      return <SliderQuestion question={question} />;
    case "singleChoice":
      return <SingleChoiceQuestion question={question} />;
    case "yesno":
      return <YesnoQuestion question={question} />;
    case "ratingScale":
      return <RatingScaleQuestion question={question} />;

    default:
      return <div>Тип вопроса пока не реализован</div>;
  }
};
