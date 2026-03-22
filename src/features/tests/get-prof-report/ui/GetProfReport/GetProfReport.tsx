import type { FC } from "react";
import { DropdownMenuItem } from "@/shared/shadcn";
import { FileText } from "lucide-react";
import {
  useGetProfReportMutation,
  useGetTestMethodQuery,
} from "../../model/queries";

export interface GetProfReportProps {
  testId: string;
}

export const GetProfReport: FC<GetProfReportProps> = ({ testId }) => {
  const { mutate } = useGetProfReportMutation();
  useGetTestMethodQuery(testId);

  const onClick = () => {
    mutate(testId);
  };

  return (
    <DropdownMenuItem onClick={onClick} icon={<FileText />}>
      Отчёт для профориентолога
    </DropdownMenuItem>
  );
};
