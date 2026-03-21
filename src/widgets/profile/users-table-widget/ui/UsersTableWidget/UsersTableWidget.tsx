import type { FC } from "react";
import { CreateUser } from "@/features/profile/create-user";
import { UsersTable } from "@/entities/profile";
import styles from "./styles.module.scss";

export const UsersTableWidget: FC = () => {
  return (
    <div className={styles["container"]}>
      <UsersTable />
      <div>
        <CreateUser />
      </div>
    </div>
  );
};
