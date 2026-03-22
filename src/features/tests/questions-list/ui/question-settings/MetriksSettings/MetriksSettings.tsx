import { useState, type FC } from "react";
import styles from "./styles.module.scss";
import {
    Button,
    Dialog,
    DialogContent,
    DialogTrigger,
    Field,
    FieldDescription,
    FieldLabel,
    Input,
} from "@/shared/shadcn";
import { Plus, Trash } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import type { AddMetrikForm } from "../../../model/types";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/shared/shadcn/components/ui/select";
import { useQuestionStore } from "../../../model/store";
import {
    addMetricSelector,
    removeMetricSelector,
    selectedQuestionSelector,
    updateMetricSelector,
} from "../../../model/selector";
import { FORMUL_TYPE } from "../../../model/contants";

const MetriksSettings: FC = () => {
    const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>();
    const selectedQuestion = useQuestionStore(selectedQuestionSelector);
    const addMetric = useQuestionStore(addMetricSelector);
    const updateMetric = useQuestionStore(updateMetricSelector);
    const removeMetric = useQuestionStore(removeMetricSelector);
    const { register, control, handleSubmit, resetField } =
        useForm<AddMetrikForm>();
    const onSubmit = (data: AddMetrikForm) => {
        addMetric(data.optionId, data);
        handleCloseModalOpen(false);
    };

    const handleCloseModalOpen = (open: boolean) => {
        if (!open) {
            resetField("optionId");
            resetField("text");
            resetField("value");
            setIsAddModalOpen(false);
            return;
        }
        setIsAddModalOpen(true);
    };
    return (
        <div className={styles.container}>
            <Dialog open={isAddModalOpen} onOpenChange={handleCloseModalOpen}>
                <DialogTrigger>
                    <Button className={styles.addMetriksButton} icon={<Plus />}>
                        Добавить метрику
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Field className={styles.field}>
                            <FieldLabel>Название метрики</FieldLabel>
                            <Input {...register("text")} />
                        </Field>
                        <Field className={styles.field}>
                            <FieldLabel>Значение</FieldLabel>
                            <FieldDescription>
                                Введите значение, которое будет добавлено при
                                ответе
                            </FieldDescription>
                            <Input type="number" {...register("value")} />
                        </Field>
                        <Field className={styles.field}>
                            <FieldLabel>Вариант ответа</FieldLabel>
                            <Controller
                                control={control}
                                name="optionId"
                                render={({ field }) => (
                                    <Select
                                        onValueChange={field.onChange}
                                        value={field.value}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Выберите ответ" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {selectedQuestion?.options?.map(
                                                    (option) => (
                                                        <SelectItem
                                                            key={option.id}
                                                            value={option.id}
                                                        >
                                                            {option.text}
                                                        </SelectItem>
                                                    ),
                                                )}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </Field>
                        <Field className={styles.field}>
                            <FieldLabel>Тип формулы для расчета</FieldLabel>
                            <Controller
                                control={control}
                                name="type"
                                render={({ field }) => (
                                    <Select
                                        onValueChange={field.onChange}
                                        value={field.value}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Выберите тип" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {FORMUL_TYPE.map((type) => (
                                                    <SelectItem
                                                        key={type.type}
                                                        value={type.type}
                                                    >
                                                        {type.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </Field>
                        <Button className={styles.submitButton} type="submit">
                            Создать
                        </Button>
                    </form>
                </DialogContent>
            </Dialog>
            {selectedQuestion?.options &&
                selectedQuestion?.options?.map((option) => {
                    return option?.metriks?.map((met) => (
                        <div className={styles.metrik} key={met.id}>
                            <div className={styles.metrikContainer}>
                                <p className={styles.metrikText}>{met.text}</p>
                                <p className={styles.optionDescription}>
                                    {option.text}
                                </p>
                            </div>
                            <div className={styles.metActions}>
                                <div className={styles.metrikValueContainer}>
                                    <p className={styles.metrikValueText}>
                                        Оценка:{" "}
                                    </p>
                                    <Input
                                        className={styles.metrikValue}
                                        type="number"
                                        value={met.value}
                                        onChange={(e) =>
                                            updateMetric(option.id, met.id, {
                                                value: Number(e.target.value),
                                            })
                                        }
                                    />
                                </div>
                                <Button
                                    onClick={() =>
                                        removeMetric(option.id, met.id)
                                    }
                                    variant="destructive"
                                >
                                    <Trash />
                                </Button>
                            </div>
                        </div>
                    ));
                })}
        </div>
    );
};

export default MetriksSettings;
