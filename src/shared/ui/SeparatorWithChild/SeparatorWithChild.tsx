import type { FC, HTMLAttributes } from "react";
import styles from "./styles.module.scss";
import { cn } from "@/shared/shadcn";

export interface SeparatorWithChildProps extends HTMLAttributes<HTMLDivElement> {
  animated?: boolean;
}

export const SeparatorWithChild: FC<SeparatorWithChildProps> = ({
  className,
  children,
  animated,
  ...props
}) => {
  return (
    <div
      className={cn(className, styles["container"], {
        [styles["animated"]]: animated,
      })}
      {...props}
    >
      <div className={styles["line"]} />
      {children}
      <div className={styles["line"]} />
    </div>
  );
};
