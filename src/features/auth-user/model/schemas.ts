import z from "zod";

const NAME_REGEX = /^[A-Za-zА-Яа-яЁё -]+$/;

export const AuthUserFormSchema = z.object({
  surname: z
    .string()
    .trim()
    .min(1, { error: "Введите фамилию" })
    .regex(NAME_REGEX, { error: "Фамилия должна содержать только буквы" }),
  name: z
    .string()
    .trim()
    .min(1, { error: "Введите имя" })
    .regex(NAME_REGEX, { error: "Имя должно содержать только буквы" }),
  patronymic: z
    .string()
    .trim()
    .min(1, { error: "Введите отчество" })
    .regex(NAME_REGEX, { error: "Отчество должно содержать только буквы" }),
  phone_number: z
    .string()
    .trim()
    .min(1, { error: "Введите телефон" })
    .regex(/^\+7\d{10}$/, { error: "Неверный формат телефона" }),
  email: z
    .string()
    .trim()
    .min(1, { error: "Введите email" })
    .email({ error: "Неверный email" }),
  agreement: z.boolean().refine((value) => value === true, {
    message: "Нужно принять условия",
  }),
});

export type AuthUserFormValues = z.infer<typeof AuthUserFormSchema>;
