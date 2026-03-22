import { useEffect, useState, type FC } from "react";
import { Label, RadioGroup, RadioGroupItem } from "@/shared/shadcn";
import styles from "./styles.module.scss";
import type { QuestionRendererProps } from "../../model/types";

export const YesnoQuestion: FC<QuestionRendererProps> = ({
    question,
    onChange,
}) => {
    const [value, setValue] = useState("");

    const scale = ["Да", "Нет"];

    useEffect(() => {
        onChange?.({ target: { value } }, question);
    }, [value]);
    return (
        <RadioGroup
            value={value}
            onValueChange={setValue}
            className={styles.container}
        >
            <div className={styles.scale}>
                {scale.map((item) => {
                    const id = `rating-scale-${question.order}-${item}`;

                    return (
                        <div key={item} className={styles.scaleItem}>
                            <RadioGroupItem
                                value={String(item)}
                                id={id}
                                className={styles.radio}
                            />
                            <Label htmlFor={id} className={styles.label}>
                                {item}
                            </Label>
                        </div>
                    );
                })}
            </div>
        </RadioGroup>
    );
};
