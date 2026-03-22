import type { FC } from "react";
import type { QuestionCardProps } from "../../model/types";
import { QuestionDescription } from "../QuestionDescription/QuestionDescription";
import { QuestionAnswer } from "../QuestionAnswer/QuestionAnswer";
import styles from "./styles.module.scss";
import { cn } from "@/shared/shadcn";

export const QuestionCard: FC<QuestionCardProps> = ({
    question,
    onClick,
    isActive,
    onChange,
}) => {
    return (
        <div
            onClick={() => onClick?.(question)}
            className={cn(styles.container, { [styles.isActive]: isActive })}
        >
            <QuestionDescription question={question} />
            <QuestionAnswer question={question} onChange={onChange} />
        </div>
    );
};
