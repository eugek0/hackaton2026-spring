import { useEffect, type FC } from "react";
import styles from "./styles.module.scss";
import { Controller, useForm } from "react-hook-form";
import type { PropertiesSettingsForm } from "../../../model/types";
import {
    Button,
    Field,
    FieldGroup,
    FieldLabel,
    Textarea,
} from "@/shared/shadcn";
import { Switch } from "@/shared/shadcn/components/ui/switch";
import { useQuestionStore } from "../../../model/store";
import {
    selectedQuestionSelector,
    updateSelectedQuestionSelector,
} from "../../../model/selector";
import { QUESTION_WITH_OPTIONS } from "../../../model/contants";
import { Plus } from "lucide-react";

const PropertiesSettings: FC = () => {
    const { register, setValue, control } = useForm<PropertiesSettingsForm>({
        mode: "onChange",
    });
    const selectedQuestion = useQuestionStore(selectedQuestionSelector);
    const updateSelectedQuestion = useQuestionStore(
        updateSelectedQuestionSelector,
    );

    useEffect(() => {
        if (selectedQuestion) {
            setValue("textQuestion", selectedQuestion.text);
            setValue("isRequired", selectedQuestion.is_required);
        }
    }, [selectedQuestion]);

    const handleAddAnswers = () => {};

    return (
        <div className={styles.container}>
            <FieldGroup>
                <Field>
                    <FieldLabel>Текст вопроса</FieldLabel>
                    <Textarea
                        {...register("textQuestion", {
                            onChange: (e) => {
                                updateSelectedQuestion({
                                    text: e.target.value,
                                });
                            },
                        })}
                    />
                </Field>
                <Field className="flex-row">
                    <FieldLabel>Обязательный вопрос</FieldLabel>
                    <Controller
                        control={control}
                        name="isRequired"
                        render={({ field }) => (
                            <Switch
                                checked={field.value}
                                onCheckedChange={(checked) => {
                                    field.onChange(checked);

                                    updateSelectedQuestion({
                                        is_required: checked,
                                    });
                                }}
                            />
                        )}
                    />
                </Field>
                {selectedQuestion &&
                    QUESTION_WITH_OPTIONS.includes(selectedQuestion.type) && (
                        <div className={styles.answerContainer}>
                            <h1 className={styles.headerAnswers}>Варианты ответов</h1>
                            <Button icon={<Plus />} className={styles.answerButton}>
                                Добавить ответ
                            </Button>
                        </div>
                    )}
            </FieldGroup>
        </div>
    );
};

export default PropertiesSettings;
