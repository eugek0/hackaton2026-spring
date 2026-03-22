import type { FC } from "react";
import { DatePicker } from "@/shared/ui/DatePicker/DatePicker";
import styles from "./styles.module.scss";
import type { QuestionRendererProps } from "../../model/types";

export const DateQuestion: FC<QuestionRendererProps> = ({
    onChange,
    question,
}) => {
    return (
        <div className={styles.container}>
            <DatePicker onChange={onChange as any} question={question}/>
        </div>
    );
};
