import type z from "zod";
import type { EditUserFieldsSchema } from "./schemas";

export type EditUserFields = z.infer<typeof EditUserFieldsSchema>
