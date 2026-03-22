import { useEffect, useState, type FC } from "react";
import styles from "./styles.module.scss";
import { Controller, useForm } from "react-hook-form";
import type { PropertiesSettingsForm } from "../../../model/types";
import {
    Button,
    Field,
    FieldGroup,
    FieldLabel,
    Input,
    Textarea,
} from "@/shared/shadcn";
import { Switch } from "@/shared/shadcn/components/ui/switch";
import { useQuestionStore } from "../../../model/store";
import {
    addOptionelector,
    removeOptionSelector,
    selectedQuestionSelector,
    updateSelectedOptionSelector,
    updateSelectedQuestionSelector,
} from "../../../model/selector";
import { QUESTION_WITH_OPTIONS } from "../../../model/contants";
import { Plus, Trash } from "lucide-react";

const PropertiesSettings: FC = () => {
    const [editingOptionId, setEditingOptionId] = useState<string | null>(null);
    const { register, setValue, control } = useForm<PropertiesSettingsForm>({
        mode: "onChange",
    });
    const selectedQuestion = useQuestionStore(selectedQuestionSelector);
    const updateSelectedQuestion = useQuestionStore(
        updateSelectedQuestionSelector,
    );
    const addOption = useQuestionStore(addOptionelector);
    const removeOption = useQuestionStore(removeOptionSelector);
    const updateSelectedOption = useQuestionStore(updateSelectedOptionSelector);

    useEffect(() => {
        if (selectedQuestion) {
            setValue("textQuestion", selectedQuestion.text);
            setValue("isRequired", selectedQuestion.is_required);
        }
    }, [selectedQuestion]);

    const handleAddAnswers = () => {
        if (!selectedQuestion) return;

        addOption();
    };

    const handleDeleteAnswer = (id: string) => {
        removeOption(id);
    };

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
                        <>
                            <div className={styles.answerContainer}>
                                <h1 className={styles.headerAnswers}>
                                    Варианты ответов
                                </h1>
                                <Button
                                    icon={<Plus />}
                                    className={styles.answerButton}
                                    onClick={handleAddAnswers}
                                >
                                    Добавить ответ
                                </Button>
                            </div>
                            <div>
                                <div>
                                    {selectedQuestion?.options?.map(
                                        (option) => (
                                            <div
                                                className={styles.option}
                                                key={option.id}
                                            >
                                                {editingOptionId ===
                                                option.id ? (
                                                    <Input
                                                        value={option.text}
                                                        autoFocus
                                                        onBlur={() =>
                                                            setEditingOptionId(
                                                                null,
                                                            )
                                                        }
                                                        onChange={(e) =>
                                                            updateSelectedOption(
                                                                option.id,
                                                                {
                                                                    text: e
                                                                        .target
                                                                        .value,
                                                                },
                                                            )
                                                        }
                                                    />
                                                ) : (
                                                    <span
                                                        onClick={() =>
                                                            setEditingOptionId(
                                                                option.id,
                                                            )
                                                        }
                                                        className={
                                                            styles.optionText
                                                        }
                                                    >
                                                        {option.text ||
                                                            "Новый ответ"}
                                                    </span>
                                                )}
                                                <Button
                                                    onClick={() =>
                                                        handleDeleteAnswer(
                                                            option.id,
                                                        )
                                                    }
                                                    variant="destructive"
                                                >
                                                    <Trash />
                                                </Button>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>
                        </>
                    )}
            </FieldGroup>
        </div>
    );
};

export default PropertiesSettings;
