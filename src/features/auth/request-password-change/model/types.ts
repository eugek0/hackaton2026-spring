import type z from "zod";
import type { RequestPasswordChangeFieldsSchema } from "./schemas";

export interface RequestPasswordChangePayload {
  email: string;
}

export type RequestPasswordChangeFields = z.infer<
  typeof RequestPasswordChangeFieldsSchema
>;
