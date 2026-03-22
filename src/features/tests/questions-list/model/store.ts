import { create, type StateCreator } from "zustand";
import type { QuestionState, QuestionStore } from "./types";
import type {
    QuestionI,
    QuestionMetriksI,
    QuestionOptionI,
} from "@/shared/types/question.types";

const initialState: QuestionState = {
    questionList: [],
    selectedQuestion: null,
    testTitle: null,
    answers: [],
};

const questionStore: StateCreator<QuestionStore> = (set) => ({
    ...initialState,
    setQuestionList: (questions: QuestionI[]) =>
        set(() => ({
            questionList: questions,
        })),
    addQuestion: (question) =>
        set((state) => ({
            questionList: [...state.questionList, question],
        })),
    deleteQuestion: (id) =>
        set((state) => {
            const updatedList = state.questionList.filter((q) => q.id !== id);

            // Если выбранный вопрос — тот, который удаляем, сбрасываем selectedQuestion
            const updatedSelected =
                state.selectedQuestion?.id === id
                    ? null
                    : state.selectedQuestion;

            return {
                questionList: updatedList,
                selectedQuestion: updatedSelected,
            };
        }),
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
    addMetric: (optionId, data) =>
        set((state) => {
            if (!state.selectedQuestion) return state;

            const newMetric: QuestionMetriksI = {
                id: crypto.randomUUID(),
                text: data.text ?? "",
                value: data.value ?? 0,
                type: data.type ?? "sum",
            };

            const updatedOptions = (state.selectedQuestion.options ?? []).map(
                (opt) =>
                    opt.id === optionId
                        ? {
                              ...opt,
                              metriks: [...opt.metriks, newMetric],
                          }
                        : opt,
            );

            const updatedQuestion: QuestionI = {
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
    removeMetric: (optionId, metricId) =>
        set((state) => {
            if (!state.selectedQuestion) return state;

            const updatedOptions = (state.selectedQuestion.options ?? []).map(
                (opt) =>
                    opt.id === optionId
                        ? {
                              ...opt,
                              metriks: opt.metriks.filter(
                                  (m) => m.id !== metricId,
                              ),
                          }
                        : opt,
            );

            const updatedQuestion: QuestionI = {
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
    updateMetric: (optionId, metricId, data) =>
        set((state) => {
            if (!state.selectedQuestion) return state;

            const updatedOptions = (state.selectedQuestion.options ?? []).map(
                (opt) =>
                    opt.id === optionId
                        ? {
                              ...opt,
                              metriks: opt.metriks.map((m) =>
                                  m.id === metricId ? { ...m, ...data } : m,
                              ),
                          }
                        : opt,
            );

            const updatedQuestion: QuestionI = {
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
    setTestTitle: (title) => set({ testTitle: title }),
    addAnswer: (answer) =>
        set((state) => {
            const exists = state.answers.find((a) => a.question_id === answer.question_id);

            if (exists) {
                return {
                    answers: state.answers.map((a) =>
                        a.question_id === answer.question_id ? answer : a,
                    ),
                };
            }

            return {
                answers: [...state.answers, answer],
            };
        }),
});

export const useQuestionStore = create<QuestionStore>()(questionStore);
