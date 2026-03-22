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
