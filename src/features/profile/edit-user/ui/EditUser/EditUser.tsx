import { useState, type FC } from "react";
import { Edit, Mail, Phone, User } from "lucide-react";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenuItem,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/shadcn";
import { zodResolver } from "@hookform/resolvers/zod";
import { EditUserFieldsSchema } from "../../model/schemas";
import { DatePicker } from "@/shared/ui";
import type { EditUserFields } from "../../model/types";
import type { UserForManagement } from "@/entities/profile/model/types";
import { useEditUserMutation } from "../../model/queries";

export interface EditUserProps {
  user: UserForManagement;
}

export const EditUser: FC<EditUserProps> = ({ user }) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const {
    register,
    formState: { errors },
    reset,
    control,
    handleSubmit,
  } = useForm({
    resolver: zodResolver(EditUserFieldsSchema),
    values: user,
  });

  const { mutateAsync } = useEditUserMutation();

  const onModalOpenChange = (open: boolean) => {
    setIsModalOpen(open);
  };

  const onModalClose = () => {
    setIsModalOpen(false);
  };

  const onSubmit: SubmitHandler<EditUserFields> = async (values) => {
    console.log(values);

    await mutateAsync(values);
    onModalClose();
    reset();
  };

  return (
    <Dialog onOpenChange={onModalOpenChange} open={isModalOpen}>
      <DialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(event) => event.preventDefault()}
          icon={<Edit />}
        >
          Редактировать
        </DropdownMenuItem>
      </DialogTrigger>
      <DialogContent onClick={(event) => event.stopPropagation()}>
        <DialogHeader>
          <DialogTitle>Редактировать пользователя</DialogTitle>
        </DialogHeader>
        <FieldGroup>
          <Field data-invalid={!!errors.firstName}>
            <FieldLabel htmlFor="firstName">Имя</FieldLabel>
            <InputGroup>
              <InputGroupInput {...register("firstName")} id="firstName" />
              <InputGroupAddon align="inline-end">
                <User />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.firstName]} />
          </Field>
          <Field data-invalid={!!errors.lastName}>
            <FieldLabel htmlFor="lastName">Фамилия</FieldLabel>
            <InputGroup>
              <InputGroupInput {...register("lastName")} id="lastName" />
              <InputGroupAddon align="inline-end">
                <User />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.lastName]} />
          </Field>
          <Field data-invalid={!!errors.middleName}>
            <FieldLabel htmlFor="middleName">Отчество</FieldLabel>
            <InputGroup>
              <InputGroupInput {...register("middleName")} id="middleName" />
              <InputGroupAddon align="inline-end">
                <User />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.middleName]} />
          </Field>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">Почта</FieldLabel>
            <InputGroup>
              <InputGroupInput {...register("email")} id="email" />
              <InputGroupAddon align="inline-end">
                <Mail />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.email]} />
          </Field>
          <Field data-invalid={!!errors.phone}>
            <FieldLabel htmlFor="email">Номер телефона</FieldLabel>
            <InputGroup>
              <InputGroupInput {...register("phone")} id="phone" />
              <InputGroupAddon align="inline-end">
                <Phone />
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.phone]} />
          </Field>
          <Field data-invalid={!!errors.expiresAt}>
            <FieldLabel htmlFor="expiresAt">Дата истечения аккаунта</FieldLabel>
            <Controller
              name="expiresAt"
              control={control}
              render={({ field }) => <DatePicker {...field} />}
            />

            <FieldError errors={[errors.expiresAt]} />
          </Field>
        </FieldGroup>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Отмена</Button>
          </DialogClose>
          <Button
            onClick={handleSubmit(onSubmit)}
            icon={<Edit />}
            type="submit"
          >
            Редактировать
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
