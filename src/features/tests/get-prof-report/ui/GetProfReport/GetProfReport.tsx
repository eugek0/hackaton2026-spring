import type { FC } from "react";
import { DropdownMenuItem } from "@/shared/shadcn";
import { FileText } from "lucide-react";
import {
  useGetMetricsCalcsQuery,
  useGetProfDocxReportMutation,
  useGetProfHtmlReportMutation,
  useGetTestMethodQuery,
} from "../../model/queries";
import { useGetProfileQuery } from "@/entities/profile";

export interface GetProfReportProps {
  testId: string;
  report_type: "docx" | "html";
}

export const GetProfReport: FC<GetProfReportProps> = ({
  testId,
  report_type,
}) => {
  const { mutateAsync: getHtml } = useGetProfHtmlReportMutation();
  const { mutateAsync: getDocx } = useGetProfDocxReportMutation();
  const { data: test } = useGetTestMethodQuery(testId);
  const { data: profile } = useGetProfileQuery();
  const { data: metrics } = useGetMetricsCalcsQuery(testId);

  const onClick = async () => {
    if (!profile) return;

    if (report_type === "docx") {
      const response = await getDocx({
        ai_analitik: false,
        personal_information: profile,
        metriks_calculation: metrics ?? [],
        answer: test ?? [],
        test_id: testId,
        report_type: "psychologist",
      });

      const byteCharacters = atob(response.data?.docx_base64 ?? "");
      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);

      const blob = new Blob([byteArray], {
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      });

      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = response.data?.filename ?? "report.docx";

      document.body.appendChild(a);
      a.click();

      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (report_type === "html") {
      const response = await getHtml({
        ai_analitik: false,
        personal_information: profile,
        metriks_calculation: metrics ?? [],
        answer: test ?? [],
        test_id: testId,
        report_type: "psychologist",
      });

      const blob = new Blob([response.data?.html ?? ""], {
        type: "text/html;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "report.html";

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <DropdownMenuItem onClick={onClick} icon={<FileText />}>
      Отчёт для профориентолога {report_type === "docx" ? "(DOCX)" : "(HTML)"}
    </DropdownMenuItem>
  );
};
