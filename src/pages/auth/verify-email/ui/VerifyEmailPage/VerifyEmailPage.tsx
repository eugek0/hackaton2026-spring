import type { FC } from "react";
import { useParams, useSearch } from "@tanstack/react-router";
import { VerifyEmailForm } from "@/widgets/auth/verify-email-form";
import { VerifyRegisterEmail } from "@/features/auth/verify-email";
import styles from "./styles.module.scss";
import { VerifyLoginEmail } from "@/features/auth/verify-email/ui/VerifyLoginEmail/VerifyLoginEmail";

export const VerifyEmailPage: FC = () => {
  const { activation } = useParams({
    from: "/_non-protected/auth/verify-email/$activation",
  });
  const { mode } = useSearch({
    from: "/_non-protected/auth/verify-email/$activation",
  });

  return (
    <div className={styles["container"]}>
      <VerifyEmailForm>
        {mode === "register" ? (
          <VerifyRegisterEmail activation={activation} />
        ) : (
          <VerifyLoginEmail activation={activation} />
        )}
      </VerifyEmailForm>
    </div>
  );
};
