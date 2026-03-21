import QuestionList from "@/features/tests/questions-list/ui/questions-list/QuestionList";
import styles from "./styles.module.scss";
import DropZone from "@/features/tests/questions-list/ui/drop-zone/DropZone";
import { DragDropProvider } from "@dnd-kit/react";
import { useQuestionStore } from "@/features/tests/questions-list/model/store";
import { addQuestionSelector } from "@/features/tests/questions-list/model/selector";

const CreateTest = () => {
    const addQuestion = useQuestionStore(addQuestionSelector);
    const handleDragEnd = (e: any) => {
        if (e.operation.target) {
            addQuestion({
                type: e.operation.source.id,
                text: "Введите ошибку",
            });
        }
    };
    return (
        <DragDropProvider onDragEnd={handleDragEnd}>
            <div className={styles.container}>
                <QuestionList />

                <DropZone />

                <div>12312</div>
            </div>
        </DragDropProvider>
    );
};

export default CreateTest;
