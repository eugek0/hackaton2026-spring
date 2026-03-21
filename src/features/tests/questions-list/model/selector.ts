import type { QuestionStore } from "./types";


export const questionStateSelector = (state: QuestionStore) => state
export const addQuestionSelector = (state: QuestionStore) => state.addQuestion
export const questionListSelector = (state: QuestionStore) => state.questionList
export const selectQuestionSelector = (state: QuestionStore) => state.selectQuestion
export const selectedQuestionSelector = (state: QuestionStore) => state.selectedQuestion
export const updateSelectedQuestionSelector = (state: QuestionStore) => state.updateSelectedQuestion