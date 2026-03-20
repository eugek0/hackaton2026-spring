import type { FC } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock } from "lucide-react";
import { processFormErrors } from "@/shared/utils";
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
import { useChangePasswordMutation } from "../../model/queries";
import type { ChangePasswordFields } from "../../model/types";
import { ChangePasswordFieldsSchema } from "../../model/schemas";
import { INITIAL_FIELD_VALUES } from "../../model/constants";
import { isAxiosError } from "axios";
import { toast } from "sonner";

export interface ChangePasswordProps {
  activation: string;
}

export const ChangePassword: FC<ChangePasswordProps> = ({ activation }) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ChangePasswordFieldsSchema),
    defaultValues: INITIAL_FIELD_VALUES,
  });

  const navigate = useNavigate();

  const { mutateAsync, isPending } = useChangePasswordMutation();

  const onSubmit: SubmitHandler<ChangePasswordFields> = async (values) => {
    try {
      const { repeatNewPassword: _, ...payload } = values;

      await mutateAsync({
        ...payload,
        resetToken: activation,
      });
      navigate({ to: "/auth/login" });
    } catch (error) {
      if (!isAxiosError(error) || error.status !== 400) throw error;
      toast.error(error.response?.data.message, {
        className: "error-sonner",
        position: "top-center",
      });
      processFormErrors(setError, error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldSet>
        <FieldLegend>Изменить пароль</FieldLegend>
        <FieldGroup>
          <Field data-invalid={!!errors.newPassword}>
            <FieldLabel htmlFor="newPassword">Новый пароль</FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...register("newPassword")}
                id="newPassword"
                type="password"
                autoComplete="new-password"
              />
              <InputGroupAddon align="inline-end">
                <Lock />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.newPassword]} />
          </Field>
          <Field data-invalid={!!errors.repeatNewPassword}>
            <FieldLabel htmlFor="repeatNewPassword">
              Повторите новый пароль
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...register("repeatNewPassword")}
                id="repeatNewPassword"
                type="password"
              />
              <InputGroupAddon align="inline-end">
                <Lock />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.repeatNewPassword]} />
          </Field>
        </FieldGroup>
        <Field>
          <Button loading={isPending} type="submit">
            Изменить
          </Button>
        </Field>
      </FieldSet>
    </form>
  );
};
