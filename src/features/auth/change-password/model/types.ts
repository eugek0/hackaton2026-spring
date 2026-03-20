import type z from "zod";
import type { ChangePasswordFieldsSchema } from "./schemas";

export interface ChangePasswordMethodPayload {
  newPassword: string;
  resetToken: string;
}

export type ChangePasswordFields = z.infer<typeof ChangePasswordFieldsSchema>;
