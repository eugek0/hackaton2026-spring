import type z from "zod";
import type { RegisterFieldsSchema } from "./schemas";

export interface RegisterMethodPayload {
  email: string;
  password: string;
}

export interface RegisterMethodResponse {
  activationLink: string;
}

export type RegisterFields = z.infer<typeof RegisterFieldsSchema>;
