import type { FC } from "react";
import { Button } from "@/shared/shadcn";
import { useCompleteTestMutation } from "@/features/auth-user/model/queries";
import styles from "./styles.module.scss";
import TestAttempt from "@/features/tests/test-attempt/ui/test-attempt";
import { useNavigate } from "@tanstack/react-router";

export interface AttemptPageProps {
  attemptId: string;
}

export const AttemptPage: FC<AttemptPageProps> = ({ attemptId }) => {
  const { mutateAsync: completeTest, isPending } = useCompleteTestMutation();
  const navigate = useNavigate();

  const handleCompleteTest = async () => {
    const authUserToken = localStorage.getItem("authUserToken");

    const response = await completeTest({
      attempt_id: attemptId,
    });

    const message = response.data?.message;

    if (!message || !authUserToken) {
      return;
    }

    localStorage.removeItem("testId");

    navigate({
      to: "/auth-user/$token",
      params: { token: authUserToken },
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Страница попытки</h1>
        <TestAttempt />

        <Button
          className={styles.button}
          type="button"
          loading={isPending}
          onClick={handleCompleteTest}
        >
          Завершить тест
        </Button>
      </div>
    </div>
  );
};
