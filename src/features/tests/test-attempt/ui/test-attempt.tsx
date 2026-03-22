import { useEffect, type FC } from "react";
import { useGetTestMethodQuery } from "../../get-prof-report/model/queries";
import { QuestionCard } from "@/shared/ui/QuestionsTypes/ui/QuestionCard/QuestionCard";
import { useQuestionStore } from "../../questions-list/model/store";
import {
    addAnswerSelector,
    setQuestionListSelector,
} from "../../questions-list/model/selector";
import type { QuestionI } from "@/shared/types/question.types";

const TestAttempt: FC = () => {
    const testId = localStorage.getItem("testId");
    const { data: tests } = useGetTestMethodQuery(testId ?? "");
    const setQuestionList = useQuestionStore(setQuestionListSelector);
    const addAnswer = useQuestionStore(addAnswerSelector);

    useEffect(() => {
        setQuestionList([]);
    }, []);

    const handleOnChange = (e: any, question: QuestionI) => {
        addAnswer({ question_id: question.id, answer: e.target.value });
    };

    return (
        <div>
            {tests?.questions.map((question) => (
                <QuestionCard
                    key={question.id}
                    question={question}
                    onChange={handleOnChange}
                />
            ))}
        </div>
    );
};

export default TestAttempt;
