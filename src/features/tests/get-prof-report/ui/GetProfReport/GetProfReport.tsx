/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, type FC } from "react";
import { DropdownMenuItem } from "@/shared/shadcn";
import { FileText } from "lucide-react";
import {
  useGetMetricsCalcsQuery,
  useGetProfDocxReportMutation,
  useGetProfHtmlReportMutation,
  useGetTestMethodQuery,
} from "../../model/queries";
import { useGetProfileQuery } from "@/entities/profile";
import { useParams } from "@tanstack/react-router";
import { ClientReportModal } from "../ClientReportModal/ClientReportModal";

export interface GetProfReportProps {
  report_type: "docx" | "html";
}

export const GetProfReport: FC<GetProfReportProps> = ({ report_type }) => {
  const [isModalOpen, setModalOpen] = useState<boolean>(false);
  const { id } = useParams({ from: "/_protected/_sidebar/test/$id" });

  const [data, setData] = useState<any>(null);

  const { mutateAsync: getHtml } = useGetProfHtmlReportMutation();
  const { mutateAsync: getDocx } = useGetProfDocxReportMutation();
  const { data: test } = useGetTestMethodQuery(id);
  const { data: profile } = useGetProfileQuery();
  const { data: metrics } = useGetMetricsCalcsQuery(id);

  const onClick = async () => {
    if (!profile) return;

    if (report_type === "docx") {
      const response = await getDocx({
        ai_analitik: false,
        personal_information: profile,
        metriks_calculation: metrics ?? [],
        answers: test?.answers ?? [],
        test_id: id,
        report_type: "psychologist",
      });
      setModalOpen(true);
      setData(response?.data?.report?.constructor_data);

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
        answers: test ?? [],
        test_id: id,
        report_type: "psychologist",
      });
      setModalOpen(true);
      setData(response?.data?.report?.constructor_data);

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
    <>
      <ClientReportModal
        data={data}
        open={isModalOpen}
        onOpenChange={setModalOpen}
        report_type={report_type}
      />
      <DropdownMenuItem
        onSelect={(event) => event.preventDefault()}
        onClick={onClick}
        icon={<FileText />}
      >
        Отчёт для профориентолога {report_type === "docx" ? "(DOCX)" : "(HTML)"}
      </DropdownMenuItem>
    </>
  );
};
