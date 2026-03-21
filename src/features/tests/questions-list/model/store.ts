import { create, type StateCreator } from "zustand";
import type { QuestionState, QuestionStore } from "./types";

const initialState: QuestionState = {
    questionList: [],
    selectedQuestion: null,
};

const questionStore: StateCreator<QuestionStore> = (set) => ({
    ...initialState,
    addQuestion: (question) =>
        set((state) => ({
            questionList: [...state.questionList, question],
        })),
    selectQuestion: (question) => set(() => ({ selectedQuestion: question })),
     updateSelectedQuestion: (data) =>
        set((state) => {
            if (!state.selectedQuestion) return state;

            const updated = {
                ...state.selectedQuestion,
                ...data,
            };

            return {
                selectedQuestion: updated,
                questionList: state.questionList.map((q) =>
                    q.id === updated.id ? updated : q
                ),
            };
        }),
});

export const useQuestionStore = create<QuestionStore>()(questionStore);
