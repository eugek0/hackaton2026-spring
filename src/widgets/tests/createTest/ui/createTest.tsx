import QuestionList from "@/features/tests/questions-list/ui/questions-list/QuestionList";
import styles from "./styles.module.scss";
import DropZone from "@/features/tests/questions-list/ui/drop-zone/DropZone";
import { DragDropProvider } from "@dnd-kit/react";
import { useQuestionStore } from "@/features/tests/questions-list/model/store";
import { addQuestionSelector } from "@/features/tests/questions-list/model/selector";
import QuestionSettings from "@/features/tests/questions-list/ui/question-settings/QuestionSettings";

const CreateTest = () => {
    const addQuestion = useQuestionStore(addQuestionSelector);
    const handleDragEnd = (e: any) => {
        if (e.operation.target) {
            addQuestion({
                type: e.operation.source.id,
                text: "Введите ошибку",
                order: 1,
            });
        }
    };
    return (
        <DragDropProvider onDragEnd={handleDragEnd}>
            <div className={styles.container}>
                <QuestionList />

                <DropZone />

                <QuestionSettings />
            </div>
        </DragDropProvider>
    );
};

export default CreateTest;
