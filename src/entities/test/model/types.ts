import type { QuestionI } from "@/shared/types/question.types";
import type { StatusTest } from "@/shared/types/tests.types";

export type GetTestResultsResponse = TestResult[];

export interface TestResult {
    ID: string;
    Name: string;
    Surname: string;
    Patronymic: string;
    PhoneNumber: string;
    EndedAt: string;
    StartedAt: string;
    Email: string;
}

export interface SaveTestMethodPayload {
    title: string;
    status: StatusTest;
    questions: QuestionI[];
    test_id: string;
}

export interface SaveTestMethodResponse {
    test_id: string;
}

export interface TestListItem {
    test_id: string;
    title: string;
    status: StatusTest;
}

export interface GetTokenPayload {
    test_id: string;
}

export interface GetTokenResponse {
    token: string;
}

export interface SavePermissionPayload {
    test_id: string;
    answers: QuestionAnswer[];
}

export interface QuestionAnswer {
    question_id: string;
    answer: string;
}
