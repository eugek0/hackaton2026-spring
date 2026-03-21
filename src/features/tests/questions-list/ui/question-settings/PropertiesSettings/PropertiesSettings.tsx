import type { FC } from "react";
import styles from './styles.module.scss'
import { useForm } from "react-hook-form";
import type { PropertiesSettingsForm } from "../../../model/types";
import { Field, FieldGroup, FieldLabel, Textarea } from "@/shared/shadcn";
import { Switch } from "@/shared/shadcn/components/ui/switch";

const PropertiesSettings: FC = () => {
    const {register} = useForm<PropertiesSettingsForm>()
    return <div className={styles.container}>
        <FieldGroup>
            <Field>
                <FieldLabel>
                    Текст вопроса
                </FieldLabel>
                <Textarea {...register('textQuestion')}/>
            </Field>
            <Field  className="flex-row">
                <FieldLabel>
                    Обязательный вопрос
                </FieldLabel>
                <Switch/>
            </Field>
        </FieldGroup>
    </div>;
};

export default PropertiesSettings;
