import type z from "zod";
import type { CreateUserFieldsSchema } from "./schemas";

export type CreateUserFields = z.infer<typeof CreateUserFieldsSchema>;
