import type { FC } from "react";
import styles from "./styles.module.scss";
import { Inbox } from "lucide-react";

const EmptyOptions: FC = () => {
    return (
        <div className={styles.container}>
            <Inbox />
            <p>Добавьте ответы на вопрос</p>
        </div>
    );
};

export default EmptyOptions;
