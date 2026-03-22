import { useGetProfileQuery } from "@/entities/profile";
import { DropdownMenuItem } from "@/shared/shadcn";
import { FileText } from "lucide-react";
import type { FC } from "react";
import { useGetReportBlocksQuery } from "../../model/queries";

export interface GetClientReportProps {
  report_type: "docx" | "html";
  testId: string;
}

export const GetClientReport: FC<GetClientReportProps> = ({
  report_type,
  testId,
}) => {
  const { data: profile } = useGetProfileQuery();
  const { data: blocks } = useGetReportBlocksQuery();

  const onClick = async () => {
    if (!profile) return;

    if (report_type === "docx") {
    } else if (report_type === "html") {
    }
  };

  return (
    <DropdownMenuItem
      onSelect={(event) => event.preventDefault()}
      onClick={onClick}
      icon={<FileText />}
    >
      Отчет для клиента {report_type === "docx" ? "(DOCX)" : "(HTML)"}
    </DropdownMenuItem>
  );
};
