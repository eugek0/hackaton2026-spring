import { QuestionCard } from "@/shared/ui/QuestionsTypes/ui/QuestionCard/QuestionCard";
import {
    questionListSelector,
    selectedQuestionSelector,
    selectQuestionSelector,
} from "../../model/selector";
import { useQuestionStore } from "../../model/store";
import styles from "./styles.module.scss";
import type { QuestionI } from "@/shared/types/question.types";

const SelectedQuestionList = () => {
    const questionList = useQuestionStore(questionListSelector);
    const selectQuestion = useQuestionStore(selectQuestionSelector);
    const handleClickQuestion = (question: QuestionI) => {
        selectQuestion(question);
    };
    const selectedQuestion = useQuestionStore(selectedQuestionSelector);
    return (
        <div className={styles.container}>
            {questionList.map((question, index) => (
                <QuestionCard
                    key={question.id}
                    question={{ ...question, order: index + 1 }}
                    onClick={handleClickQuestion}
                    isActive={question.id === selectedQuestion?.id}
                />
            ))}
        </div>
    );
};

export default SelectedQuestionList;
