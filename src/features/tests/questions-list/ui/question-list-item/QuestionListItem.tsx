import type { FC } from "react";
import styles from "./styles.module.scss";
import type { QuestionListItemProps } from "../../model/types";
import { GripVertical } from "lucide-react";
import { useDraggable } from "@dnd-kit/react";

export const QuestionListItem: FC<QuestionListItemProps> = ({
    icon: Icon,
    name,
    type,
}) => {
    const { ref } = useDraggable({
        id: type,
        data: {
            type,
        },
    });

    return (
        <div
            ref={ref}
            className={styles.container}
        >
            <div className={styles.titleContainer}>
                <Icon className={styles.icon} />
                <p>{name}</p>
            </div>
            <GripVertical />
        </div>
    );
};

export default QuestionListItem;
