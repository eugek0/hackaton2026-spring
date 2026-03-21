import type { ColumnDef } from "@tanstack/react-table";
import { cn } from "@/shared/shadcn";
import type { UserForManagement } from "../../model/types";
import styles from "./styles.module.scss";

export const COLUMNS: ColumnDef<UserForManagement>[] = [
  {
    accessorKey: "lastName",
    header: "Фамилия",
  },
  {
    accessorKey: "firstName",
    header: "Имя",
  },
  {
    accessorKey: "middleName",
    header: "Отчество",
  },
  {
    accessorKey: "email",
    header: "Адрес электронной почты",
  },
  {
    accessorKey: "phone",
    header: "Номер телефона",
  },
  {
    accessorKey: "isExpired",
    header: "Статус",
    cell: (props) =>
      props.row.original.isExpired ? (
        <div className={styles["status-cell"]}>
          <div className={cn(styles["dot"], styles["expired"])} />
          <span>Срок действия аккаунта иссек</span>
        </div>
      ) : (
        <div className={styles["status-cell"]}>
          <div className={cn(styles["dot"], styles["active"])} />
          <span>Аккаунт активен</span>
        </div>
      ),
  },
];
