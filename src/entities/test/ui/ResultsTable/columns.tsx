import type { ColumnDef } from "@tanstack/react-table";
import type { TestResult } from "../../model/types";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/shadcn";
import { Ellipsis } from "lucide-react";
import dayjs from "dayjs";
import { GetProfReport } from "@/features/tests/get-prof-report";
import { GetClientReport } from "@/features/tests/get-prof-report/ui/GetClientReport/GetClientReport";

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
          <GetClientReport report_type="html" testId={props.row.original.ID} />
          <GetClientReport report_type="docx" testId={props.row.original.ID} />
          <GetProfReport report_type="html" testId={props.row.original.ID} />
          <GetProfReport report_type="docx" testId={props.row.original.ID} />
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];
