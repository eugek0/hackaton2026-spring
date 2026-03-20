import z from "zod";
import { REQUIRED_FIELD_MESSAGE } from "@/shared/constants";

export const LoginFieldsSchema = z.object({
  email: z
    .string()
    .nonempty({ error: REQUIRED_FIELD_MESSAGE })
    .pipe(z.email({ error: "Невалидный Email адрес" })),
  password: z.string().nonempty({ error: REQUIRED_FIELD_MESSAGE }),
});
