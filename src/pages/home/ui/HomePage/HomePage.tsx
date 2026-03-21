import type { FC } from "react";
import { QuestionCard } from "@/shared/ui/QuestionsTypes/ui/QuestionCard/QuestionCard";

export const HomePage: FC = () => {
  // const mockQuestion = {
  //   order: 1,
  //   text: "Введите ваше имя",
  //   type: "text" as const,
  // };

  // const mockQuestion = {
  //   order: 1,
  //   text: "Расскажите о себе",
  //   type: "textArea" as const,
  // };

  const mockQuestion = {
    order: 1,
    text: "Укажите дату рождения",
    type: "date" as const,
  };
  return <QuestionCard question={mockQuestion} />;
};
