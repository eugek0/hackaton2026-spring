import type { FC, HTMLAttributes } from "react";
import { Key, Mail, MoveRight } from "lucide-react";
import { cn } from "@/shared/shadcn";
import styles from "./styles.module.scss";

export type VerifyEmailFormProps = HTMLAttributes<HTMLDivElement>;

export const VerifyEmailForm: FC<VerifyEmailFormProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div className={cn(className, styles["container"])} {...props}>
      <div className={styles["icons-row"]}>
        <div className={styles["icon-wrapper"]}>
          <Key className={styles["icon"]} />
        </div>
        <div className={styles["icon-wrapper__naked"]}>
          <MoveRight className={styles["icon"]} />
        </div>
        <div className={styles["icon-wrapper"]}>
          <Mail className={styles["icon"]} />
        </div>
      </div>
      <div className={styles["content"]}>
        <div className={styles["text-wrapper"]}>
          <p className={styles["title"]}>Проверьте вашу почту</p>
          <p className={styles["description"]}>
            Мы отправили 6-тизначный код подтверждения на ваш почтовый ящик
          </p>
        </div>
        {children}
      </div>
    </div>
  );
};
