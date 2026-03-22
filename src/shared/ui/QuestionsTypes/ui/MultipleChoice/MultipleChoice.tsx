import type { FC } from "react";
import type { QuestionI } from "@/shared/types/question.types";
import { Checkbox, Label } from "@/shared/shadcn";
import styles from "./styles.module.scss";
import EmptyOptions from "@/shared/ui/EmptyOptions/EmptyOptions";

export interface MultipleChoiceQuestionProps {
    question: QuestionI;
}

export const MultipleChoiceQuestion: FC<MultipleChoiceQuestionProps> = ({
    question,
}) => {
    const options = question.options;
    if (!options || options.length === 0) {
        return <EmptyOptions />;
    }
    return (
        <div className={styles.container}>
            {options?.map((option, index) => {
                const id = `multiple-choice-${question.order}-${index}`;

                return (
                    <div key={option.text} className={styles.option}>
                        <Checkbox id={id} className={styles.checkbox} />
                        <Label htmlFor={id} className={styles.optionLabel}>
                            {option.text}
                        </Label>
                    </div>
                );
            })}
        </div>
    );
};
