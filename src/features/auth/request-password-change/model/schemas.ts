import { REQUIRED_FIELD_MESSAGE } from "@/shared/constants";
import z from "zod";

export const RequestPasswordChangeFieldsSchema = z.object({
  email: z
    .string()
    .nonempty({ error: REQUIRED_FIELD_MESSAGE })
    .pipe(z.email({ error: "Невалидный Email адрес" })),
});
