// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import QuestionList from "@/features/tests/questions-list/ui/questions-list/QuestionList";
import styles from "./styles.module.scss";
import DropZone from "@/features/tests/questions-list/ui/drop-zone/DropZone";
import { DragDropProvider } from "@dnd-kit/react";
import { useQuestionStore } from "@/features/tests/questions-list/model/store";
import { addQuestionSelector } from "@/features/tests/questions-list/model/selector";
import QuestionSettings from "@/features/tests/questions-list/ui/question-settings/QuestionSettings";
import SelectedQuestionList from "@/features/tests/questions-list/ui/selected-question-list/SelectedQuestionList";
import { v4 as uuidv4 } from "uuid";

const CreateTest = () => {
  const addQuestion = useQuestionStore(addQuestionSelector);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleDragEnd = (e: any) => {
    if (e.operation.target) {
      addQuestion({
        type: e.operation.source.id,
        text: "Введите текст",
        id: uuidv4(),
        is_required: false,
      });
    }
  };
  return (
    <DragDropProvider onDragEnd={handleDragEnd}>
      <div className={styles.container}>
        <QuestionList />

        <DropZone>
          <SelectedQuestionList />
        </DropZone>

        <QuestionSettings />
      </div>
    </DragDropProvider>
  );
};

export default CreateTest;
