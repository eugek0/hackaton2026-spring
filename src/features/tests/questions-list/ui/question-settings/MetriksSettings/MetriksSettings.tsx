import type { FC } from "react";
import styles from "./styles.module.scss";
import { Button } from "@/shared/shadcn";
import { Plus } from "lucide-react";

const MetriksSettings: FC = () => {
    return (
        <div className={styles.container}>
            <Button className={styles.addMetriksButton} icon={<Plus />}>Добавить метрику</Button>
        </div>
    );
};

export default MetriksSettings;
