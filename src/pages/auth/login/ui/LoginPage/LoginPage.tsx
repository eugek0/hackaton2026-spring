import type { FC } from "react";
import { LoginForm } from "@/features/auth/login";
import { AuthForm } from "@/widgets/auth/auth-form";
import styles from "./styles.module.scss";

export const LoginPage: FC = () => {
  return (
    <div className={styles["container"]}>
      <AuthForm link={{ text: "Зарегистрироваться", to: "/auth/register" }}>
        <LoginForm />
      </AuthForm>
    </div>
  );
};
