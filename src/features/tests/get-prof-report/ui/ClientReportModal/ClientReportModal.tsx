/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Button,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
} from "@/shared/shadcn";
import { InfoIcon } from "lucide-react";
import { useState, type FC } from "react";
import {
  useGetProfDocxReportMutation,
  useGetProfHtmlReportMutation,
  useGetReportBlocksQuery,
  useGetTestMethodQuery,
} from "../../model/queries";
import { useGetProfileQuery } from "@/entities/profile";
import { useParams } from "@tanstack/react-router";

export interface ClientReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  report_type: "docx" | "html";
  data: any;
}

export const ClientReportModal: FC<ClientReportModalProps> = ({
  open,
  data,
  onOpenChange,
  report_type,
}) => {
  const [selected, setSelected] = useState<string[]>([]);

  const { id } = useParams({ from: "/_protected/_sidebar/test/$id" });

  const { data: blocks } = useGetReportBlocksQuery();
  const { mutateAsync: getHtml } = useGetProfHtmlReportMutation();
  const { mutateAsync: getDocx } = useGetProfDocxReportMutation();
  const { data: test } = useGetTestMethodQuery(id);
  const { data: profile } = useGetProfileQuery();

  const onConfirm = async () => {
    if (!profile) return;

    if (report_type === "docx") {
      const response = await getDocx({
        ai_analitik: false,
        personal_information: profile,
        constructor_data: data,
        answers: test?.answers ?? [],
        block_id: selected,
        test_id: id,
        report_type: "client",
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
        constructor_data: data,
        answers: test?.answers ?? [],
        block_id: selected,
        test_id: id,
        report_type: "client",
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

    setSelected([]);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Сгенерировать отчет для клиента</DialogTitle>
        </DialogHeader>
        <h3>Выберите блоки для отчета</h3>
        {blocks?.map((block: any) => (
          <div key={block?.type}>
            <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
              <Checkbox
                checked={selected.includes(block?.type)}
                onCheckedChange={(checked) =>
                  checked
                    ? setSelected((prev) => [...prev, block?.type])
                    : setSelected((prev) =>
                        prev.filter((i) => i !== block?.type),
                      )
                }
                id={block?.type}
              />
              <Label htmlFor={block?.type}>{block?.title}</Label>
              <div title={block?.description}>
                <InfoIcon style={{ width: 15, height: 15 }} />
              </div>
            </div>
          </div>
        ))}
        <DialogFooter>
          <DialogClose>
            <Button variant="secondary">Отмена</Button>
          </DialogClose>
          <Button onClick={onConfirm}>Сгенерировать</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
