import z from "zod";
import { REQUIRED_FIELD_MESSAGE } from "@/shared/constants";
import { PHONE_REGEX } from "@/shared/regex";

export const CreateUserFieldsSchema = z.object({
  firstName: z.string().nonempty({ error: REQUIRED_FIELD_MESSAGE }),
  lastName: z.string().nonempty({ error: REQUIRED_FIELD_MESSAGE }),
  middleName: z.string().optional(),
  email: z
    .string()
    .nonempty({ error: REQUIRED_FIELD_MESSAGE })
    .pipe(z.email({ error: "Невалидный Email адрес" })),
  phone: z
    .string()
    .nonempty({ error: REQUIRED_FIELD_MESSAGE })
    .regex(PHONE_REGEX, { error: "Неправильно введен номер телефона" }),
  expiresAt: z.date({ error: REQUIRED_FIELD_MESSAGE }).optional(),
  password: z.string().nonempty({ error: REQUIRED_FIELD_MESSAGE }),
});
