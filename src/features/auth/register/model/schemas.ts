import z, { string } from "zod";
import { REQUIRED_FIELD_MESSAGE } from "@/shared/constants";
import { PASSWORD_REGEX } from "@/shared/regex";

export const RegisterFieldsSchema = z
  .object({
    email: string()
      .nonempty({ error: REQUIRED_FIELD_MESSAGE })
      .pipe(z.email({ error: "Невалидный Email адрес" })),
    password: string()
      .min(8, { error: "Минимум 8 символов" })
      .nonempty({ error: REQUIRED_FIELD_MESSAGE })
      .pipe(
        z.string().regex(PASSWORD_REGEX, {
          error: "Слабый пароль (используйте a-z, A-Z и спецсимволы)",
        }),
      ),
    repeatPassword: z.string(),
  })
  .refine(({ password, repeatPassword }) => password === repeatPassword, {
    error: "Пароли должны совпадать",
    path: ["repeatPassword"],
  });
