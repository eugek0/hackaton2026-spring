import type { FC } from "react";
import { EditableAvatar } from "@/widgets/profile/editable-avatar";
import { ProfileDescription } from "@/entities/profile";
import styles from "./styles.module.scss";
import { Card } from "@/shared/shadcn";

export const ProfileCard: FC = () => {
  return (
    <Card className={styles["container"]}>
      <EditableAvatar />
      <ProfileDescription />
    </Card>
  );
};
