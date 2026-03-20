import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { isValidationError } from "../typeguards";

export const processFormErrors = <F extends FieldValues>(
  setError: UseFormSetError<F>,
  error: unknown,
) => {
  if (!isValidationError<keyof F>(error)) throw error;
  setError(error.response.data.cause as Path<F>, {
    message: error.response.data.message,
  });
  return;
};
