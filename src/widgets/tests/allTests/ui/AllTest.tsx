import { Button } from "@/shared/shadcn";
import { Plus } from "lucide-react";
import type { FC } from "react";
import styles from "./styles.module.scss";
import AllTestList from "@/features/tests/allTests/ui/AllTestList";
import { Link } from "@tanstack/react-router";

const AllTests: FC = () => {
    return (
        <div>
            <header className={styles.header}>
                <h1>Методики и тесты</h1>
                <Link to={`/tests/create/${crypto.randomUUID()}`}>
                    <Button icon={<Plus />}>Создать тест</Button>
                </Link>
            </header>
            <AllTestList />
        </div>
    );
};

export default AllTests;
