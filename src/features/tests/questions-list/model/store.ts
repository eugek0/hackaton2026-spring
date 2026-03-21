import { create, type StateCreator } from "zustand";
import type { QuestionState, QuestionStore } from "./types";
import type { QuestionI, QuestionOptionI } from "@/shared/types/question.types";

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
                    q.id === updated.id ? updated : q,
                ),
            };
        }),
    addOption: () =>
        set((state) => {
            if (!state.selectedQuestion) return state;

            const newOption: QuestionOptionI = {
                id: crypto.randomUUID(),
                text: "Изменить текст",
                metriks: [],
            };

            const updatedQuestion: QuestionI = {
                ...state.selectedQuestion,
                options: [...(state.selectedQuestion.options ?? []), newOption],
            };

            return {
                selectedQuestion: updatedQuestion,
                questionList: state.questionList.map((q) =>
                    q.id === updatedQuestion.id ? updatedQuestion : q,
                ),
            };
        }),
    updateSelectedOption: (id, data) =>
        set((state) => {
            if (!state.selectedQuestion) return state;

            const options = state.selectedQuestion.options || [];

            const updatedOptions = options.map((opt) =>
                opt.id === id
                    ? {
                          ...opt,
                          ...data,
                      }
                    : opt,
            );

            const updatedQuestion = {
                ...state.selectedQuestion,
                options: updatedOptions,
            };

            return {
                selectedQuestion: updatedQuestion,
                questionList: state.questionList.map((q) =>
                    q.id === updatedQuestion.id ? updatedQuestion : q,
                ),
            };
        }),
    removeOption: (id) =>
        set((state) => {
            if (!state.selectedQuestion) return state;

            const updatedQuestion: QuestionI = {
                ...state.selectedQuestion,
                options:
                    state.selectedQuestion.options?.filter(
                        (opt) => opt.id !== id,
                    ) ?? [],
            };

            return {
                selectedQuestion: updatedQuestion,
                questionList: state.questionList.map((q) =>
                    q.id === updatedQuestion.id ? updatedQuestion : q,
                ),
            };
        }),
});

export const useQuestionStore = create<QuestionStore>()(questionStore);
