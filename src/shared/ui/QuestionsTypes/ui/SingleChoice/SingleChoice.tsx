import { useState, type FC } from "react";
import { Label, RadioGroup, RadioGroupItem } from "@/shared/shadcn";
import styles from "./styles.module.scss";
import EmptyOptions from "@/shared/ui/EmptyOptions/EmptyOptions";
import type { QuestionRendererProps } from "../../model/types";

export const SingleChoiceQuestion: FC<QuestionRendererProps> = ({
    question,
    onChange,
}) => {
    const [value, setValue] = useState("");
    const options = question.options;
    if (!options || options.length === 0) {
        return <EmptyOptions />;
    }

    return (
        <RadioGroup
            value={value}
            onValueChange={(value) => {
              setValue(value)
              onChange?.({ target: { value } }, question);
            }}
            className={styles.container}
        >
            {question.options?.map((option, index) => {
                const id = `single-choice-${question.order}-${index}`;

                return (
                    <div key={option.text} className={styles.option}>
                        <RadioGroupItem
                            value={option.text}
                            id={id}
                            className={styles.radio}
                        />
                        <Label htmlFor={id} className={styles.optionLabel}>
                            {option.text}
                        </Label>
                    </div>
                );
            })}
        </RadioGroup>
    );
};
