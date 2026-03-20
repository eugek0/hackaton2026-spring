import type { FC } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import { Mail, Lock } from "lucide-react";
import {
  Button,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/shadcn";
import { processFormErrors } from "@/shared/utils";
import { INITIAL_FIELD_VALUES } from "../../model/constants";
import { LoginFieldsSchema } from "../../model/schemas";
import { useLoginMutation } from "../../model/queries";
import type { LoginFields } from "../../model/types";
import styles from "./styles.module.scss";

export const LoginForm: FC = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(LoginFieldsSchema),
    defaultValues: INITIAL_FIELD_VALUES,
  });

  const navigate = useNavigate();

  const { mutateAsync, isPending } = useLoginMutation();

  const onSubmit: SubmitHandler<LoginFields> = async (values) => {
    try {
      const response = await mutateAsync(values);
      if (!response.data?.loginToken) return;

      navigate({
        to: "/auth/verify-email/$activation",
        params: { activation: response.data.loginToken },
        search: { mode: "login" },
      });
    } catch (error) {
      processFormErrors(setError, error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldSet>
        <FieldLegend className={styles["legend"]}>
          <span>Войти в аккаунт</span>
          <Link
            className={styles["request-password-change"]}
            to="/auth/request-password-change"
          >
            Забыли пароль?
          </Link>
        </FieldLegend>
        <FieldGroup>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <InputGroup>
              <InputGroupInput {...register("email")} id="email" type="email" />
              <InputGroupAddon align="inline-end">
                <Mail />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.email]} />
          </Field>
          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor="password">Пароль</FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...register("password")}
                id="password"
                type="password"
                autoComplete="new-password"
              />
              <InputGroupAddon align="inline-end">
                <Lock />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.password]} />
          </Field>
        </FieldGroup>
        <Field>
          <Button loading={isPending} type="submit">
            Войти
          </Button>
        </Field>
      </FieldSet>
    </form>
  );
};
