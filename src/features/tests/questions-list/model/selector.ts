import type { QuestionStore } from "./types";


export const questionStateSelector = (state: QuestionStore) => state
export const addQuestionSelector = (state: QuestionStore) => state.addQuestion
export const questionListSelector = (state: QuestionStore) => state.questionList