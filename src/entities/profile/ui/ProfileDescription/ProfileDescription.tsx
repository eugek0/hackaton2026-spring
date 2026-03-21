import type { FC } from "react";
import { Lock } from "lucide-react";
import {
  Field,
  FieldGroup,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/shadcn";
import { useGetProfileQuery } from "../../model/queries";

export const ProfileDescription: FC = () => {
  const { data: profile } = useGetProfileQuery();

  const fio = `${profile?.firstName} ${profile?.lastName}${profile?.middleName ? ` ${profile.middleName}` : ""}`;

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="fio">Фамилия, имя и отчество</FieldLabel>
        <InputGroup>
          <InputGroupInput id="fio" value={fio} disabled />
          <InputGroupAddon align="inline-end">
            <Lock />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="email">Электронная почта</FieldLabel>
        <InputGroup>
          <InputGroupInput id="email" value={profile?.email} disabled />
          <InputGroupAddon align="inline-end">
            <Lock />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="phone">Номер телефона</FieldLabel>
        <InputGroup>
          <InputGroupInput id="phone" value={profile?.phone} disabled />
          <InputGroupAddon align="inline-end">
            <Lock />
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </FieldGroup>
  );
};
