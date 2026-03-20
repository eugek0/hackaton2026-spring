import type z from "zod";
import type { LoginFieldsSchema } from "./schemas";

export interface LoginMethodPayload {
  email: string;
  password: string;
}

export interface LoginMethodResponse {
  loginToken: string;
}

export type LoginFields = z.infer<typeof LoginFieldsSchema>;
