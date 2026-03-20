import { useState, type FC, type HTMLAttributes } from "react";
import { Link, Lock, Mail, MoveRight } from "lucide-react";
import { cn } from "@/shared/shadcn";
import { RequestPasswordChange } from "@/features/auth/request-password-change";
import styles from "./styles.module.scss";

export type RequestPasswordChangeFormProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
>;

export const RequestPasswordChangeForm: FC<
  RequestPasswordChangeFormProps
> = ({ className, ...props }) => {
  const [isRequested, setIsRequested] = useState<boolean>(false);

  const onRequest = () => {
    setIsRequested(true);
  };

  return isRequested ? (
    <div className={styles["container"]}>
      <div className={styles["icons-row"]}>
        <div className={styles["icon-wrapper"]}>
          <Link className={styles["icon"]} />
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
            Мы отправили ссылку для сброса пароля на ваш почтовый ящик
          </p>
        </div>
      </div>
    </div>
  ) : (
    <div className={cn(className, styles["container"])} {...props}>
      <div className={styles["icon-wrapper"]}>
        <Lock className={styles["icon"]} />
      </div>
      <div className={styles["content"]}>
        <div className={styles["text-wrapper"]}>
          <p className={styles["title"]}>Введите свой Email адрес</p>
          <p className={styles["description"]}>
            Вам на почту будет отправлена ссылка для сброса пароля
          </p>
        </div>
        <RequestPasswordChange onSubmitCallback={onRequest} />
      </div>
    </div>
  );
};
