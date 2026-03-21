import QuestionList from "@/features/tests/questions-list/ui/questions-list/QuestionList";
import type { FC } from "react";
import styles from './styles.module.scss'

const CreateTest: FC = () => {
    return (
        <div className={styles.container}>
            <QuestionList />
            <div>qe</div>
            <div>12312</div>
        </div>
    );
};

export default CreateTest;
