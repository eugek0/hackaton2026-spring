import type { QuestionStore } from "./types";

export const questionStateSelector = (state: QuestionStore) => state;
export const addQuestionSelector = (state: QuestionStore) => state.addQuestion;
export const questionListSelector = (state: QuestionStore) =>
    state.questionList;
export const selectQuestionSelector = (state: QuestionStore) =>
    state.selectQuestion;
export const selectedQuestionSelector = (state: QuestionStore) =>
    state.selectedQuestion;
export const updateSelectedQuestionSelector = (state: QuestionStore) =>
    state.updateSelectedQuestion;
export const addOptionelector = (state: QuestionStore) => state.addOption;
export const updateSelectedOptionSelector = (state: QuestionStore) =>
    state.updateSelectedOption;
export const removeOptionSelector = (state: QuestionStore) =>
    state.removeOption;
export const addMetricSelector = (state: QuestionStore) => state.addMetric;
export const removeMetricSelector = (state: QuestionStore) =>
    state.removeMetric;
export const updateMetricSelector = (state: QuestionStore) =>
    state.updateMetric;
export const deleteQuestionSelector = (state: QuestionStore) =>
    state.deleteQuestion;
export const testTitleSelector = (state: QuestionStore) =>
    state.testTitle;
export const setTestTitleSelector = (state: QuestionStore) =>
    state.setTestTitle;
export const setQuestionListSelector = (state: QuestionStore) =>
    state.setQuestionList;
export const addAnswerSelector = (state: QuestionStore) =>
    state.addAnswer; 
export const answersSelector = (state: QuestionStore) =>
    state.answers; 