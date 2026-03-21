import { create, type StateCreator } from "zustand";
import type { QuestionState, QuestionStore } from "./types";

const initialState: QuestionState = {
    questionList: [],
};

const questionStore: StateCreator<QuestionStore> = (set) => ({
    ...initialState,
    addQuestion: (question) =>
        set((state) => ({
            questionList: [...state.questionList, question],
        })),
});

export const useQuestionStore = create<QuestionStore>()(questionStore);
