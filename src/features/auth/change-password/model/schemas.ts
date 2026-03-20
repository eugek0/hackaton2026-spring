import z, { string } from "zod";
import { REQUIRED_FIELD_MESSAGE } from "@/shared/constants";
import { PASSWORD_REGEX } from "@/shared/regex";

export const ChangePasswordFieldsSchema = z
  .object({
    newPassword: string()
      .min(8, { error: "Минимум 8 символов" })
      .nonempty({ error: REQUIRED_FIELD_MESSAGE })
      .pipe(
        z.string().regex(PASSWORD_REGEX, {
          error: "Слабый пароль (используйте a-z, A-Z и спецсимволы)",
        }),
      ),
    repeatNewPassword: z.string(),
  })
  .refine(
    ({ newPassword, repeatNewPassword }) => newPassword === repeatNewPassword,
    {
      error: "Пароли должны совпадать",
      path: ["repeatNewPassword"],
    },
  );
