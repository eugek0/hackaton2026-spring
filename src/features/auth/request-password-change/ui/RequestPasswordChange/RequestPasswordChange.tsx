import type { FC, HTMLAttributes } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { processFormErrors } from "@/shared/utils";
import {
  Button,
  Field,
  FieldError,
  FieldGroup,
  FieldSet,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/shadcn";
import { RequestPasswordChangeFieldsSchema } from "../../model/schemas";
import { useRequestPasswordChangeMutation } from "../../model/queries";
import type { RequestPasswordChangeFields } from "../../model/types";
import { INITIAL_FIELD_VALUES } from "../../model/constants";
import styles from "./styles.module.scss";

export interface RequestPasswordChangeProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  onSubmitCallback?: () => void;
}

export const RequestPasswordChange: FC<RequestPasswordChangeProps> = ({
  onSubmitCallback,
}) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(RequestPasswordChangeFieldsSchema),
    defaultValues: INITIAL_FIELD_VALUES,
  });

  const { mutateAsync, isPending } = useRequestPasswordChangeMutation();

  const onSubmit: SubmitHandler<RequestPasswordChangeFields> = async (
    values,
  ) => {
    try {
      await mutateAsync(values);
      onSubmitCallback?.();
    } catch (error) {
      processFormErrors(setError, error);
    }
  };

  return (
    <form className={styles["container"]} onSubmit={handleSubmit(onSubmit)}>
      <FieldSet>
        <FieldGroup>
          <Field data-invalid={!!errors.email}>
            <InputGroup>
              <InputGroupInput {...register("email")} id="email" type="email" />
              <InputGroupAddon align="inline-end">
                <Mail />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.email]} />
          </Field>
        </FieldGroup>
        <Field>
          <Button loading={isPending} type="submit">
            Отправить
          </Button>
        </Field>
      </FieldSet>
    </form>
  );
};
