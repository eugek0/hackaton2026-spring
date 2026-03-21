import type { FC } from "react";
import { Save } from "lucide-react";
import { Button } from "@/shared/shadcn";
import { useEditUserInfoByUserMutation } from "../../model/queries";
import { useProfileEditor } from "@/entities/profile";
import { toast } from "sonner";

export const EditUserInfoByUser: FC = () => {
  const about = useProfileEditor((store) => store.about);

  const { mutateAsync, isPending } = useEditUserInfoByUserMutation();

  const onClick = async () => {
    await mutateAsync({ about });

    toast.success("Информация успешно отредактирована", {
      position: "top-center",
    });
  };

  return (
    <Button onClick={onClick} icon={<Save />} loading={isPending} size="sm">
      Сохранить
    </Button>
  );
};
