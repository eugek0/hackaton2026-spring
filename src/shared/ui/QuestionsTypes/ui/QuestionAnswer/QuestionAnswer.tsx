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

export const QuestionAnswer: FC<QuestionRendererProps> = ({ question, onChange }) => {
  switch (question.type) {
    case "text":
      return <TextQuestion question={question} onChange={onChange} />;
    case "textArea":
      return <TextAreaQuestion question={question} onChange={onChange} />;
    case "date":
      return <DateQuestion question={question} onChange={onChange} />;
    case "multipleChoice":
      return <MultipleChoiceQuestion question={question} onChange={onChange} />;
    case "number":
      return <NumberQuestion question={question} onChange={onChange} />;
    case "slider":
      return <SliderQuestion question={question} onChange={onChange} />;
    case "singleChoice":
      return <SingleChoiceQuestion question={question} onChange={onChange} />;
    case "yesno":
      return <YesnoQuestion question={question} onChange={onChange} />;
    case "ratingScale":
      return <RatingScaleQuestion question={question} onChange={onChange} />;

    default:
      return <div>Тип вопроса пока не реализован</div>;
  }
};
