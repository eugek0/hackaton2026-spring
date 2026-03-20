import type { FC } from "react";
import { RequestPasswordChangeForm } from "@/widgets/auth/request-password-change-form";
import styles from "./styles.module.scss";

export const RequestPasswordChangePage: FC = () => {
  return (
    <div className={styles["container"]}>
      <RequestPasswordChangeForm />
    </div>
  );
};
