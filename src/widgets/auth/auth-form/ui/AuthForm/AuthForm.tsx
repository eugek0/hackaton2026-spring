import type { FC, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { SeparatorWithChild } from "@/shared/ui";
import styles from "./styles.module.scss";

export interface AuthFormProps {
  children?: ReactNode;
  link?: AuthFormLink;
}

export interface AuthFormLink {
  text: string;
  to: string;
}

export const AuthForm: FC<AuthFormProps> = ({ children, link }) => {
  return (
    <div className={styles["container"]}>
      <div className={styles["form"]}>{children}</div>
      {link && (
        <>
          <SeparatorWithChild className={styles["separator"]} animated>
            <span>или</span>
          </SeparatorWithChild>
          <Link className={styles["link"]} to={link?.to}>
            {link?.text}
          </Link>
        </>
      )}
    </div>
  );
};
