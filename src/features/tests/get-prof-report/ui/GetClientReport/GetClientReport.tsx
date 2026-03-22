/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, type FC } from "react";
import { FileText } from "lucide-react";
import { DropdownMenuItem } from "@/shared/shadcn";
import { ClientReportModal } from "../ClientReportModal/ClientReportModal";
import {
  useGetJsonMutation,
  useGetMetricsCalcsQuery,
  useGetTestMethodQuery,
} from "../../model/queries";
import { useParams } from "@tanstack/react-router";
import { useGetProfileQuery } from "@/entities/profile";

export interface GetClientReportProps {
  report_type: "docx" | "html";
}

export const GetClientReport: FC<GetClientReportProps> = ({ report_type }) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [data, setData] = useState<any>(null);
  const { id } = useParams({ from: "/_protected/_sidebar/test/$id" });

  const { mutateAsync } = useGetJsonMutation();
  const { data: test } = useGetTestMethodQuery(id);
  const { data: profile } = useGetProfileQuery();
  const { data: metrics } = useGetMetricsCalcsQuery(id);

  const onClick = async () => {
    const response = await mutateAsync({
      ai_analitik: false,
      personal_information: profile,
      metriks_calculation: metrics ?? [],
      answers: test?.answers ?? [],
      test_id: id,
      report_type: "psychologist",
    });
    setData(response.data);
    setIsModalOpen(true);
  };

  return (
    <>
      <ClientReportModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        data={data}
        report_type={report_type}
      />
      <DropdownMenuItem
        onSelect={(event) => event.preventDefault()}
        onClick={onClick}
        icon={<FileText />}
      >
        Отчет для клиента {report_type === "docx" ? "(DOCX)" : "(HTML)"}
      </DropdownMenuItem>
    </>
  );
};
