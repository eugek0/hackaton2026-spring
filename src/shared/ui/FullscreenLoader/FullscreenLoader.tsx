import type { FC } from "react";
import { Spinner } from "@/shared/shadcn";
import styles from "./styles.module.scss";

export const FullscreenLoader: FC = () => {
  return (
    <div className={styles["container"]}>
      <Spinner className={styles["spinner"]} />
    </div>
  );
};
