import { useEffect, useState, type FC } from "react";
import { Slider } from "@/shared/shadcn";
import styles from "./styles.module.scss";
import type { QuestionRendererProps } from "../../model/types";

export const SliderQuestion: FC<QuestionRendererProps> = ({
    question,
    onChange,
}) => {
    const [value, setValue] = useState([5]);

    useEffect(() => {
        onChange?.({ target: { value } }, question);
    }, [value]);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.value}>{value[0]}</span>
            </div>

            <Slider
                value={value}
                min={1}
                max={10}
                step={1}
                onValueChange={setValue}
                onChange={(e) => onChange?.(e, question)}
            />
        </div>
    );
};
