import type { UseMutationResult, UseQueryResult } from "@tanstack/react-query";
import type { AxiosError, AxiosResponse } from "axios";

export interface UnauthorizedError extends AxiosError {
  status: 401;
}

export interface ValidationError<F = unknown> extends Omit<
  AxiosError,
  "response"
> {
  response: AxiosResponse<ValidationErrorData<F>>;
}

export interface ValidationErrorData<F = unknown> {
  cause: F;
  message: string;
}

export type MutationMethod<P, R> = (
  payload: P,
) => Promise<UseMutationResult<R>>;

export type QueryMethod<P, R = unknown> = (
  payload?: P,
) => Promise<UseQueryResult<R>>;
