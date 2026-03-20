import type { FC } from "react";
import { AuthForm } from "@/widgets/auth/auth-form";
import { RegisterForm } from "@/features/auth/register";
import styles from './styles.module.scss'

export const RegisterPage: FC = () => {
  return (
    <div className={styles['container']}>
      <AuthForm link={{ text: "Войти в аккаунт", to: "/auth/login" }}>
        <RegisterForm />
      </AuthForm>
    </div>
  );
};
