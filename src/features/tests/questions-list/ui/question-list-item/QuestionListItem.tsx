import type { FC } from "react";
import styles from "./styles.module.scss";
import type { QuestionListItemProps } from "../../model/types";
import { GripVertical } from "lucide-react";

export const QuestionListItem: FC<QuestionListItemProps> = ({
    icon: Icon,
    name,
}) => {
    return (
        <div className={styles.container}>
            <div className={styles.titleContainer}>
                <Icon className={styles.icon} />
                <p>{name}</p>
            </div>
            <GripVertical />
        </div>
    );
};

export default QuestionListItem;
