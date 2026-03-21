import { useState, type FC } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useGetUsersQuery } from "../../model/queries";
import {
  cn,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/shadcn";
import { COLUMNS } from "./columns";
import styles from "./styles.module.scss";
import type { UserForManagement } from "../../model/types";

export const UsersTable: FC = () => {
  const [selected, setSelected] = useState<string | null>(null);

  const { data } = useGetUsersQuery();

  const table = useReactTable({
    data: data?.users ?? [],
    columns: COLUMNS,
    getCoreRowModel: getCoreRowModel(),
  });

  const onSelect = (row: UserForManagement) => {
    if (row.userId === selected) {
      setSelected(null);
      return;
    }

    setSelected(row.userId);
  };

  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              return (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              );
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows?.length ? (
          table.getRowModel().rows.map((row) => (
            <TableRow
              className={cn(styles["row"], {
                [styles.selected]: selected === row.original.userId,
              })}
              onClick={() => onSelect(row.original)}
              key={row.id}
              data-state={row.getIsSelected() && "selected"}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={COLUMNS.length} className="h-24 text-center">
              No results.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};
