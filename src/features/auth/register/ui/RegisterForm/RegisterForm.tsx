import type { FC } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { RegisterFieldsSchema } from "../../model/schemas";
import { useRegisterMutation } from "../../model/queries";
import type { RegisterFields } from "../../model/types";
import { useNavigate } from "@tanstack/react-router";

export const RegisterForm: FC = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(RegisterFieldsSchema),
    defaultValues: INITIAL_FIELD_VALUES,
  });

  const navigate = useNavigate();

  const { mutateAsync, isPending } = useRegisterMutation();

  const onSubmit: SubmitHandler<RegisterFields> = async (values) => {
    try {
      const { repeatPassword: _, ...payload } = values;
      const response = await mutateAsync(payload);
      if (!response.data?.activationLink) return;

      navigate({
        to: "/auth/verify-email/$activation",
        params: { activation: response.data?.activationLink },
        search: { mode: "register" },
      });
    } catch (error) {
      processFormErrors(setError, error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldSet>
        <FieldLegend>Зарегистрироваться</FieldLegend>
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
          <Field data-invalid={!!errors.repeatPassword}>
            <FieldLabel htmlFor="repeatPassword">Повторите пароль</FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...register("repeatPassword")}
                id="repeatPassword"
                type="password"
              />
              <InputGroupAddon align="inline-end">
                <Lock />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.repeatPassword]} />
          </Field>
        </FieldGroup>
        <Field>
          <Button loading={isPending} type="submit">
            Зарегистрироваться
          </Button>
        </Field>
      </FieldSet>
    </form>
  );
};
