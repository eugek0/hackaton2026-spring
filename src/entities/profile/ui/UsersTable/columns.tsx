import type { ColumnDef } from "@tanstack/react-table";
import { Ellipsis } from "lucide-react";
import {
  Button,
  cn,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/shadcn";
import type { UserForManagement } from "../../model/types";
import { BlockUser } from "@/features/profile/block-user";
import styles from "./styles.module.scss";
import { EditUser } from "@/features/profile/edit-user";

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
  {
    accessorKey: "actions",
    header: "",
    cell: (props) => (
      <div className={styles["centered"]}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button icon={<Ellipsis />} variant="ghost" size="sm" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <EditUser user={props.row.original} />
            <BlockUser userId={props.row.original.userId} />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  },
];
