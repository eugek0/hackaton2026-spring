import type { FC } from "react";
//import { useCheckGuestLinkQuery } from "@/features/auth-user/model/queries";
import styles from "./styles.module.scss";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Checkbox,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  Label,
} from "@/shared/shadcn";
import { AUTH_USER_INITIAL_VALUES } from "@/features/auth-user/model/constants";
import {
  AuthUserFormSchema,
  type AuthUserFormValues,
} from "@/features/auth-user/model/schemas";

export interface AuthUserPageProps {
  token: string;
}

export const AuthUserPage: FC<AuthUserPageProps> = ({ token: _token }) => {
  //   const { data, isLoading, isError } = useCheckGuestLinkQuery(token);

  //   if (isLoading) {
  //     return <div>Loading...</div>;
  //   }
  //   if (isError || !data) {
  //     return <div>Ссылка недействительна</div>;
  //   }
  //   //return <div>{data.Message}</div>;
  //   return <pre>{JSON.stringify(data, null, 2)}</pre>;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthUserFormValues>({
    resolver: zodResolver(AuthUserFormSchema),
    defaultValues: AUTH_USER_INITIAL_VALUES,
  });

  const onSubmit: SubmitHandler<AuthUserFormValues> = async (values) => {
    console.log(values);
  };
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Заполнение анкеты</h1>
          <p className={styles.description}>
            Перед началом тестирования укажите ваши контактные данные. Они
            необходимы для формирования персонального отчета и отправки
            результатов.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className={styles.form}>
            <Field className={styles.fieldFull} data-invalid={!!errors.surname}>
              <FieldLabel className={styles.label} htmlFor="surname">
                Фамилия <span className={styles.required}>*</span>
              </FieldLabel>
              <Input
                {...register("surname")}
                id="surname"
                placeholder="Смирнов"
                className={styles.input}
              />
              <FieldError errors={[errors.surname]} />
            </Field>

            <Field className={styles.field} data-invalid={!!errors.name}>
              <FieldLabel className={styles.label} htmlFor="name">
                Имя <span className={styles.required}>*</span>
              </FieldLabel>
              <Input
                {...register("name")}
                id="name"
                placeholder="Алексей"
                className={styles.input}
              />
              <FieldError errors={[errors.name]} />
            </Field>

            <Field className={styles.field} data-invalid={!!errors.patronymic}>
              <FieldLabel className={styles.label} htmlFor="patronymic">
                Отчество <span className={styles.required}>*</span>
              </FieldLabel>
              <Input
                {...register("patronymic")}
                id="patronymic"
                placeholder="Иванович"
                className={styles.input}
              />
              <FieldError errors={[errors.patronymic]} />
            </Field>

            <Field
              className={styles.field}
              data-invalid={!!errors.phone_number}
            >
              <FieldLabel className={styles.label} htmlFor="phone_number">
                Телефон <span className={styles.required}>*</span>
              </FieldLabel>
              <Input
                {...register("phone_number")}
                id="phone_number"
                placeholder="+79991234567"
                className={styles.input}
              />
              <FieldError errors={[errors.phone_number]} />
            </Field>

            <Field className={styles.field} data-invalid={!!errors.email}>
              <FieldLabel className={styles.label} htmlFor="email">
                Email <span className={styles.required}>*</span>
              </FieldLabel>
              <Input
                {...register("email")}
                id="email"
                placeholder="alexey@example.com"
                className={styles.input}
              />
              <FieldError errors={[errors.email]} />
            </Field>
          </FieldGroup>

          <Field
            className={styles.agreementField}
            data-invalid={!!errors.agreement}
          >
            <Controller
              name="agreement"
              control={control}
              render={({ field }) => (
                <div className={styles.agreement}>
                  <Checkbox
                    id="agreement"
                    checked={field.value}
                    onCheckedChange={(checked) =>
                      field.onChange(Boolean(checked))
                    }
                    className={styles.checkbox}
                  />
                  <Label htmlFor="agreement" className={styles.agreementText}>
                    Я даю согласие на{" "}
                    <span className={styles.link}>
                      обработку персональных данных
                    </span>{" "}
                    и принимаю{" "}
                    <span className={styles.link}>
                      условия использования сервиса
                    </span>
                  </Label>
                </div>
              )}
            />
            <FieldError errors={[errors.agreement]} />
          </Field>

          <Button className={styles.submitButton} type="submit">
            Перейти к тестированию
            <ArrowRight className={styles.submitIcon} />
          </Button>
        </form>
      </div>
    </div>
  );
};
