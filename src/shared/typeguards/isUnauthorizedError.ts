import { isAxiosError } from "axios";
import type { UnauthorizedError } from "../types";

export const isUnauthorizedError = (
  subject: unknown,
): subject is UnauthorizedError =>
  isAxiosError(subject) && subject.status === 401;
