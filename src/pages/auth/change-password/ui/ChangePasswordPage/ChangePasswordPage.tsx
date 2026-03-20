import type { FC } from "react";
import { useParams } from "@tanstack/react-router";
import { ChangePassword } from "@/features/auth/change-password";
import { AuthForm } from "@/widgets/auth/auth-form";
import styles from "./styles.module.scss";

export const ChangePasswordPage: FC = () => {
  const { activation } = useParams({
    from: "/_non-protected/auth/change-password/$activation",
  });

  return (
    <div className={styles["container"]}>
      <AuthForm>
        <ChangePassword activation={activation} />
      </AuthForm>
    </div>
  );
};
