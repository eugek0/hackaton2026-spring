import type { FC } from "react";
import { useGetTestResultsQuery } from "../../model/queries";
import { Link, useParams } from "@tanstack/react-router";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/shadcn";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { COLUMNS } from "./columns";
import styles from "./styles.module.scss";
import { ArrowLeft, RefreshCcw } from "lucide-react";

export const ResultsTable: FC = () => {
  const { id } = useParams({ from: "/_protected/_sidebar/test/$id" });

  const { data: results, refetch, isPending } = useGetTestResultsQuery(id);

  const table = useReactTable({
    data: results ?? [],
    columns: COLUMNS,
    getCoreRowModel: getCoreRowModel(),
  });

  const onReload = () => {
    refetch();
  };

  return (
    <div className={styles["container"]}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Link to="/tests">
          <Button icon={<ArrowLeft />} loading={isPending} variant="secondary">
            В список
          </Button>
        </Link>
        <Button onClick={onReload} icon={<RefreshCcw />} loading={isPending}>
          Обновить
        </Button>
      </div>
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
    </div>
  );
};
