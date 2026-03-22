import type { FC } from "react";
import { DropdownMenuItem } from "@/shared/shadcn";
import { FileText } from "lucide-react";

export const GetProfReport: FC = () => {
  const onClick = () => {};

  return (
    <DropdownMenuItem icon={<FileText />}>
      Отчёт для профориентолога
    </DropdownMenuItem>
  );
};
