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
                <Button icon={<Plus />}>
                    <Link to={`/tests/create/${crypto.randomUUID()}`}>
                        Создать тест
                    </Link>
                </Button>
            </header>
            <AllTestList />
        </div>
    );
};

export default AllTests;
