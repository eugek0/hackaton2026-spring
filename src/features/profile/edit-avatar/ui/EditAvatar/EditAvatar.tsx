import { useRef, type ChangeEventHandler, type FC } from "react";
import { Edit } from "lucide-react";
import { Button, cn } from "@/shared/shadcn";
import type { EditAvatarProps } from "./types";
import { useEditAvatarMutation } from "../../model/queries";
import styles from "./styles.module.scss";

export const EditAvatar: FC<EditAvatarProps> = ({ className }) => {
  const ref = useRef<HTMLInputElement>(null);

  const { mutate } = useEditAvatarMutation();

  const onClick = async () => {
    ref.current?.click();
  };

  const onChangeFile: ChangeEventHandler<HTMLInputElement> = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    mutate({ file });
  };

  return (
    <>
      <Button
        className={cn(styles["container"], className)}
        onClick={onClick}
        icon={<Edit />}
        size="icon-sm"
      />
      <input
        ref={ref}
        onChange={onChangeFile}
        style={{ display: "none" }}
        type="file"
      />
    </>
  );
};
