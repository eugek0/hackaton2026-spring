import { isAxiosError } from "axios";
import type { ValidationError } from "../types";

export const isValidationError = <F = unknown>(
  subject: unknown,
): subject is ValidationError<F> =>
  isAxiosError(subject) &&
  typeof subject.response?.data === "object" &&
  subject.response.data !== null &&
  "cause" in subject.response.data &&
  typeof subject.response.data.cause === "string" &&
  "message" in subject &&
  typeof subject.response.data.message === "string";
