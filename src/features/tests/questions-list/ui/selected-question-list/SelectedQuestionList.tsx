import { QuestionCard } from "@/shared/ui/QuestionsTypes/ui/QuestionCard/QuestionCard";
import {
    deleteQuestionSelector,
    questionListSelector,
    selectedQuestionSelector,
    selectQuestionSelector,
    setTestTitleSelector,
    testTitleSelector,
} from "../../model/selector";
import { useQuestionStore } from "../../model/store";
import styles from "./styles.module.scss";
import type { QuestionI } from "@/shared/types/question.types";
import { Button, Field, FieldLabel, Input } from "@/shared/shadcn";
import { Trash } from "lucide-react";

const SelectedQuestionList = () => {
    const questionList = useQuestionStore(questionListSelector);
    const selectQuestion = useQuestionStore(selectQuestionSelector);
    const handleClickQuestion = (question: QuestionI) => {
        selectQuestion(question);
    };
    const deleteQuestion = useQuestionStore(deleteQuestionSelector);
    const selectedQuestion = useQuestionStore(selectedQuestionSelector);
    const setTestTitle = useQuestionStore(setTestTitleSelector);
    const testTitle = useQuestionStore(testTitleSelector);
    return (
        <div className={styles.container}>
            <Field>
                <FieldLabel>
                    Название опросника
                </FieldLabel>
                <Input
                    value={testTitle ?? ""}
                    onChange={(e) => {
                        console.log(e.target.value)
                         setTestTitle(e.target.value)
                    }}
                    placeholder="Введите название"
                />
            </Field>
            {questionList.map((question, index) => (
                <div key={question.id} className={styles.content}>
                    <QuestionCard
                        question={{ ...question, order: index + 1 }}
                        onClick={handleClickQuestion}
                        isActive={question.id === selectedQuestion?.id}
                    />
                    <Button
                        onClick={() => deleteQuestion(question.id)}
                        className={styles.deleteButton}
                        variant="ghost"
                    >
                        <Trash className={styles.icon} />
                    </Button>
                </div>
            ))}
        </div>
    );
};

export default SelectedQuestionList;
