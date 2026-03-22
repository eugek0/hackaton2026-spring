import {
    useGetAllTestsQuery,
    useGetTokenMutation,
} from "@/entities/test/model/queries";
import styles from "./styles.module.scss";
import { STATUS_LOCALE } from "../model/contants";
import { Button, Dialog, DialogContent } from "@/shared/shadcn";
import { Forward } from "lucide-react";
import { useState, type FC } from "react";
import { Link, useNavigate } from "@tanstack/react-router";

const AllTestList: FC = () => {
    const [isTokenModalOpen, setIsTokenModalOpen] = useState<boolean>(false);
    const { data } = useGetAllTestsQuery();
    const { mutateAsync, isPending, data: tokenData } = useGetTokenMutation();
    const handleGetToken = async (testId: string) => {
        await mutateAsync(testId);
        setIsTokenModalOpen(true);
    };
    const navigate = useNavigate();

    return (
        <div>
            {data?.map((test) => (
                <div
                    onClick={() =>
                        navigate({ to: `/tests/create/${test.test_id}` })
                    }
                    className={styles.testContainer}
                    key={test.test_id}
                >
                    <p>{test.title}</p>
                    <div className={styles.actions}>
                        <div
                            className={
                                test.status === "published"
                                    ? styles.published
                                    : styles.badge
                            }
                        >
                            {STATUS_LOCALE[test.status]}
                        </div>
                        <Button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleGetToken(test.test_id);
                            }}
                            variant="ghost"
                            loading={isPending}
                            disabled={test.status !== 'published'}
                        >
                            <Forward />
                        </Button>
                    </div>
                </div>
            ))}
            <Dialog open={isTokenModalOpen} onOpenChange={setIsTokenModalOpen}>
                <DialogContent>
                    <Button variant="link">
                        <Link to={`/auth-user/${tokenData?.data?.token}`}>
                            Ссылка на прохождение
                        </Link>
                    </Button>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default AllTestList;
