import type { ColumnDef } from "@tanstack/react-table";
import type { TestResult } from "../../model/types";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/shadcn";
import { Ellipsis, FileText } from "lucide-react";
import dayjs from "dayjs";
import { GetProfReport } from "@/features/tests/get-prof-report";

export const COLUMNS: ColumnDef<TestResult>[] = [
  {
    accessorKey: "Name",
    header: "Имя",
  },
  {
    accessorKey: "EndedAt",
    header: "Дата заполнения",
    cell: (props) =>
      dayjs(props.row.original.EndedAt).format("DD.MM.YYYY HH:mm:ss"),
  },
  {
    accessorKey: "actions",
    header: "",
    cell: (props) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button icon={<Ellipsis />} size="sm" variant="ghost" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem icon={<FileText />}>
            Отчёт для клиента
          </DropdownMenuItem>
          <GetProfReport testId={props.row.original.ID} />
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];
